"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initProject = initProject;
const inquirer_1 = __importDefault(require("inquirer"));
const chalk_1 = __importDefault(require("chalk"));
const templateManager_1 = require("../utils/templateManager");
const errors_1 = require("../errors");
/**
 * 获取模板选择列表
 * @returns 模板选择项数组
 */
function getTemplateChoices() {
    const templates = (0, templateManager_1.getAvailableTemplates)();
    return templates.map(template => ({
        name: `${template.name} - ${template.description}`,
        value: template.name,
        description: template.description
    }));
}
/**
 * 初始化项目命令
 * 使用交互式提示让用户选择模板，然后复制模板到当前目录
 */
async function initProject() {
    try {
        const choices = getTemplateChoices();
        if (choices.length === 0) {
            console.log(chalk_1.default.red('错误: 没有可用的模板'));
            process.exit(1);
        }
        // 交互式选择模板
        const answers = await inquirer_1.default.prompt([
            {
                type: 'list',
                name: 'template',
                message: '请选择项目模板:',
                choices: choices.map(c => ({ name: c.name, value: c.value }))
            }
        ]);
        const selectedTemplate = answers.template;
        const targetDir = process.cwd();
        // 检查模板是否存在
        if (!(0, templateManager_1.templateExists)(selectedTemplate)) {
            console.log(chalk_1.default.red(`错误: 模板 '${selectedTemplate}' 不存在，请选择有效的模板`));
            process.exit(1);
        }
        console.log(chalk_1.default.blue(`正在初始化 ${selectedTemplate} 项目...`));
        // 复制模板到目标目录
        await (0, templateManager_1.copyTemplate)(selectedTemplate, targetDir);
        console.log(chalk_1.default.green(`✔ 项目初始化成功！`));
        console.log(chalk_1.default.gray(`模板 '${selectedTemplate}' 已复制到当前目录`));
    }
    catch (error) {
        handleInitError(error);
        process.exit(1);
    }
}
/**
 * 处理初始化过程中的错误
 * @param error 错误对象
 */
function handleInitError(error) {
    if (error instanceof errors_1.TemplateNotFoundError) {
        console.log(chalk_1.default.red(`错误: ${error.message}`));
        console.log(chalk_1.default.yellow('提示: 使用 uniboot init 查看可用模板列表'));
    }
    else if (error instanceof errors_1.ConfigurationError) {
        console.log(chalk_1.default.red(`配置错误: ${error.message}`));
        console.log(chalk_1.default.yellow('提示: 请尝试重新安装 uniboot 工具'));
    }
    else if (error instanceof errors_1.FileSystemError) {
        console.log(chalk_1.default.red(`文件系统错误: ${error.message}`));
        if (error.originalError) {
            console.log(chalk_1.default.gray(`详细信息: ${error.originalError.message}`));
        }
    }
    else {
        console.log(chalk_1.default.red(`错误: ${(0, errors_1.getErrorMessage)(error)}`));
    }
}
//# sourceMappingURL=init.js.map