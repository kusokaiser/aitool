"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateRules = updateRules;
const inquirer_1 = __importDefault(require("inquirer"));
const chalk_1 = __importDefault(require("chalk"));
const templateManager_1 = require("../utils/templateManager");
const rulesManager_1 = require("../utils/rulesManager");
const errors_1 = require("../errors");
/**
 * 获取模板选择列表
 * @returns 模板选择项数组
 */
function getTemplateChoices() {
    const templates = (0, templateManager_1.getAvailableTemplates)();
    return templates.map(template => ({
        name: `${template.name} - ${template.description}`,
        value: template.name
    }));
}
/**
 * 显示同步结果摘要
 * @param result 同步结果
 */
function displaySyncSummary(result) {
    console.log(chalk_1.default.green('\n✔ 规则文件同步完成！\n'));
    console.log(chalk_1.default.blue('同步摘要:'));
    console.log(`  新增文件: ${chalk_1.default.green(result.added.length)} 个`);
    console.log(`  更新文件: ${chalk_1.default.yellow(result.updated.length)} 个`);
    console.log(`  未变更文件: ${chalk_1.default.gray(result.unchanged.length)} 个`);
    if (result.added.length > 0) {
        console.log(chalk_1.default.green('\n新增的文件:'));
        result.added.forEach(file => {
            console.log(chalk_1.default.green(`  + ${file}`));
        });
    }
    if (result.updated.length > 0) {
        console.log(chalk_1.default.yellow('\n更新的文件:'));
        result.updated.forEach(file => {
            console.log(chalk_1.default.yellow(`  ~ ${file}`));
        });
    }
}
/**
 * 更新规则文件命令
 * 使用交互式提示让用户选择模板，然后同步规则文件到当前目录
 */
async function updateRules() {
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
                message: '请选择要同步规则的模板:',
                choices: choices
            }
        ]);
        const selectedTemplate = answers.template;
        const targetDir = process.cwd();
        console.log(chalk_1.default.blue(`正在从 ${selectedTemplate} 模板同步规则文件...`));
        // 同步规则文件
        const result = await (0, rulesManager_1.syncRules)(selectedTemplate, targetDir);
        // 显示同步结果摘要
        displaySyncSummary(result);
    }
    catch (error) {
        handleUpdateRulesError(error);
        process.exit(1);
    }
}
/**
 * 处理更新规则过程中的错误
 * @param error 错误对象
 */
function handleUpdateRulesError(error) {
    if (error instanceof errors_1.TemplateNotFoundError) {
        console.log(chalk_1.default.red(`错误: ${error.message}`));
        console.log(chalk_1.default.yellow('提示: 使用 uniboot updateRules 查看可用模板列表'));
    }
    else if (error instanceof errors_1.RulesNotFoundError) {
        console.log(chalk_1.default.yellow(`提示: ${error.message}`));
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
//# sourceMappingURL=updateRules.js.map