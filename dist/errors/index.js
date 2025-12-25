"use strict";
/**
 * 自定义错误类型
 * 用于 CLI 工具的错误处理
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.RulesNotFoundError = exports.ConfigurationError = exports.FileSystemError = exports.TemplateNotFoundError = void 0;
exports.getErrorMessage = getErrorMessage;
/**
 * 模板未找到错误
 */
class TemplateNotFoundError extends Error {
    constructor(templateName) {
        super(`模板 '${templateName}' 不存在，请选择有效的模板`);
        this.name = 'TemplateNotFoundError';
        this.templateName = templateName;
    }
}
exports.TemplateNotFoundError = TemplateNotFoundError;
/**
 * 文件系统错误
 */
class FileSystemError extends Error {
    constructor(message, originalError) {
        super(message);
        this.name = 'FileSystemError';
        this.originalError = originalError;
    }
}
exports.FileSystemError = FileSystemError;
/**
 * 配置错误（如模板文件夹缺失）
 */
class ConfigurationError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ConfigurationError';
    }
}
exports.ConfigurationError = ConfigurationError;
/**
 * 规则文件未找到错误
 */
class RulesNotFoundError extends Error {
    constructor(templateName) {
        super(`模板 '${templateName}' 中没有规则文件`);
        this.name = 'RulesNotFoundError';
        this.templateName = templateName;
    }
}
exports.RulesNotFoundError = RulesNotFoundError;
/**
 * 根据错误类型获取用户友好的错误消息
 * @param error 错误对象
 * @returns 用户友好的错误消息
 */
function getErrorMessage(error) {
    if (error instanceof TemplateNotFoundError) {
        return error.message;
    }
    if (error instanceof FileSystemError) {
        return error.message;
    }
    if (error instanceof ConfigurationError) {
        return error.message;
    }
    if (error instanceof RulesNotFoundError) {
        return error.message;
    }
    if (error instanceof Error) {
        return error.message;
    }
    return '发生未知错误';
}
//# sourceMappingURL=index.js.map