"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTemplateRulesPath = getTemplateRulesPath;
exports.scanRulesFiles = scanRulesFiles;
exports.compareRules = compareRules;
exports.syncRules = syncRules;
const path = __importStar(require("path"));
const fs = __importStar(require("fs-extra"));
const errors_1 = require("../errors");
// 规则目录配置
const RULES_DIRS = [
    '.cursor/rules',
    '.kiro/steering'
];
// 支持的规则文件扩展名
const RULES_EXTENSIONS = ['.md', '.mdc'];
/**
 * 默认模板配置
 */
const defaultTemplates = {
    uniapp: { folder: 'uniapp' },
    uniappx: { folder: 'uniappx' }
};
/**
 * 获取模板根目录路径
 */
function getTemplateRootPath() {
    return path.resolve(__dirname, '../../template');
}
/**
 * 获取模板规则目录路径
 * @param templateName 模板名称
 * @returns 模板根目录路径
 */
function getTemplateRulesPath(templateName) {
    const templateConfig = defaultTemplates[templateName];
    if (!templateConfig) {
        throw new errors_1.TemplateNotFoundError(templateName);
    }
    return path.join(getTemplateRootPath(), templateConfig.folder);
}
/**
 * 扫描指定目录下的规则文件
 * @param baseDir 基础目录路径
 * @returns 规则文件数组
 */
async function scanRulesFiles(baseDir) {
    const ruleFiles = [];
    for (const rulesDir of RULES_DIRS) {
        const fullRulesDir = path.join(baseDir, rulesDir);
        if (!await fs.pathExists(fullRulesDir)) {
            continue;
        }
        try {
            const files = await fs.readdir(fullRulesDir);
            for (const file of files) {
                const ext = path.extname(file).toLowerCase();
                if (!RULES_EXTENSIONS.includes(ext)) {
                    continue;
                }
                const absolutePath = path.join(fullRulesDir, file);
                const stat = await fs.stat(absolutePath);
                if (!stat.isFile()) {
                    continue;
                }
                const content = await fs.readFile(absolutePath, 'utf-8');
                const relativePath = path.join(rulesDir, file);
                ruleFiles.push({
                    relativePath,
                    absolutePath,
                    content,
                    size: content.length
                });
            }
        }
        catch (error) {
            if (error instanceof Error) {
                throw new errors_1.FileSystemError(`扫描规则文件失败: ${error.message}`, error);
            }
            throw new errors_1.FileSystemError('扫描规则文件时发生未知错误');
        }
    }
    return ruleFiles;
}
/**
 * 对比模板规则文件和项目规则文件
 * @param templateRules 模板规则文件数组
 * @param projectRules 项目规则文件数组
 * @returns 规则文件对比结果
 */
function compareRules(templateRules, projectRules) {
    const projectRulesMap = new Map();
    for (const rule of projectRules) {
        projectRulesMap.set(rule.relativePath, rule);
    }
    const toAdd = [];
    const toUpdate = [];
    const unchanged = [];
    for (const templateRule of templateRules) {
        const projectRule = projectRulesMap.get(templateRule.relativePath);
        if (!projectRule) {
            // 项目中不存在该规则文件，需要新增
            toAdd.push(templateRule);
        }
        else if (templateRule.size > projectRule.size) {
            // 模板文件内容更长，需要更新
            toUpdate.push(templateRule);
        }
        else {
            // 模板文件内容等于或短于项目文件，保持不变
            unchanged.push(templateRule);
        }
    }
    return { toAdd, toUpdate, unchanged };
}
/**
 * 同步规则文件从模板到目标目录
 * @param templateName 模板名称
 * @param targetDir 目标目录
 * @returns 同步结果
 */
async function syncRules(templateName, targetDir) {
    const templatePath = getTemplateRulesPath(templateName);
    // 检查模板目录是否存在
    if (!await fs.pathExists(templatePath)) {
        throw new errors_1.TemplateNotFoundError(templateName);
    }
    // 扫描模板和项目的规则文件
    const templateRules = await scanRulesFiles(templatePath);
    const projectRules = await scanRulesFiles(targetDir);
    // 如果模板中没有规则文件
    if (templateRules.length === 0) {
        throw new errors_1.RulesNotFoundError(templateName);
    }
    // 对比规则文件
    const diff = compareRules(templateRules, projectRules);
    const result = {
        added: [],
        updated: [],
        unchanged: diff.unchanged.map(r => r.relativePath)
    };
    // 复制需要新增的文件
    for (const rule of diff.toAdd) {
        const targetPath = path.join(targetDir, rule.relativePath);
        try {
            await fs.ensureDir(path.dirname(targetPath));
            await fs.writeFile(targetPath, rule.content, 'utf-8');
            result.added.push(rule.relativePath);
        }
        catch (error) {
            if (error instanceof Error) {
                throw new errors_1.FileSystemError(`复制规则文件失败: ${error.message}`, error);
            }
            throw new errors_1.FileSystemError('复制规则文件时发生未知错误');
        }
    }
    // 更新需要覆盖的文件
    for (const rule of diff.toUpdate) {
        const targetPath = path.join(targetDir, rule.relativePath);
        try {
            await fs.writeFile(targetPath, rule.content, 'utf-8');
            result.updated.push(rule.relativePath);
        }
        catch (error) {
            if (error instanceof Error) {
                throw new errors_1.FileSystemError(`更新规则文件失败: ${error.message}`, error);
            }
            throw new errors_1.FileSystemError('更新规则文件时发生未知错误');
        }
    }
    return result;
}
//# sourceMappingURL=rulesManager.js.map