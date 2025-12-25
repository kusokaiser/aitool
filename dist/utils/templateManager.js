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
exports.getAvailableTemplates = getAvailableTemplates;
exports.templateExists = templateExists;
exports.copyTemplate = copyTemplate;
const path = __importStar(require("path"));
const fs = __importStar(require("fs-extra"));
const errors_1 = require("../errors");
/**
 * 默认模板配置
 */
const defaultTemplates = {
    templates: {
        uniapp: {
            name: 'uniapp',
            description: 'UniApp 跨平台应用工程模板',
            folder: 'uniapp'
        },
        uniappx: {
            name: 'uniappx',
            description: 'UniApp X 扩展版工程模板',
            folder: 'uniappx'
        }
    }
};
/**
 * 获取模板根目录路径
 */
function getTemplateRootPath() {
    return path.resolve(__dirname, '../../template');
}
/**
 * 获取可用模板列表
 * @returns 可用模板信息数组
 */
function getAvailableTemplates() {
    const templateRoot = getTemplateRootPath();
    const templates = [];
    for (const [key, config] of Object.entries(defaultTemplates.templates)) {
        const templatePath = path.join(templateRoot, config.folder);
        templates.push({
            name: config.name,
            path: templatePath,
            description: config.description
        });
    }
    return templates;
}
/**
 * 检查模板是否存在
 * @param templateName 模板名称
 * @returns 模板是否存在
 */
function templateExists(templateName) {
    const templateConfig = defaultTemplates.templates[templateName];
    if (!templateConfig) {
        return false;
    }
    const templatePath = path.join(getTemplateRootPath(), templateConfig.folder);
    return fs.existsSync(templatePath);
}
/**
 * 复制模板到目标目录
 * @param templateName 模板名称
 * @param targetDir 目标目录
 * @throws TemplateNotFoundError 如果模板配置不存在
 * @throws ConfigurationError 如果模板文件夹不存在
 * @throws FileSystemError 如果文件系统操作失败
 */
async function copyTemplate(templateName, targetDir) {
    const templateConfig = defaultTemplates.templates[templateName];
    if (!templateConfig) {
        throw new errors_1.TemplateNotFoundError(templateName);
    }
    const templatePath = path.join(getTemplateRootPath(), templateConfig.folder);
    if (!fs.existsSync(templatePath)) {
        throw new errors_1.ConfigurationError('模板文件夹不存在，请重新安装 CLI 工具');
    }
    // 检查目标目录是否可写
    try {
        await fs.access(targetDir, fs.constants.W_OK);
    }
    catch {
        throw new errors_1.FileSystemError('无法写入目标目录，请检查权限');
    }
    try {
        await fs.copy(templatePath, targetDir, {
            overwrite: false,
            errorOnExist: false
        });
    }
    catch (error) {
        if (error instanceof Error) {
            throw new errors_1.FileSystemError(`复制模板失败: ${error.message}`, error);
        }
        throw new errors_1.FileSystemError('复制模板时发生未知错误');
    }
}
//# sourceMappingURL=templateManager.js.map