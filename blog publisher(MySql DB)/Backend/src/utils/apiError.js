export class ApiError extends Error {
    constructor(statusCode, message = "Something went wrong", errors = []) {
        super(message);
        this.errors = errors;
        this.statusCode = statusCode;
        this.success = false;
        this.data = null;
    }
}