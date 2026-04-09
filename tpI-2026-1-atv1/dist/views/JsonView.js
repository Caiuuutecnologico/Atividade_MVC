"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JsonView = void 0;
class JsonView {
    static render(res, status, payload) {
        res.status(status).json(payload);
    }
    static ok(res, payload) {
        JsonView.render(res, 200, payload);
    }
    static created(res, payload) {
        JsonView.render(res, 201, payload);
    }
    static badRequest(res, message) {
        JsonView.render(res, 400, { erro: message });
    }
    static notFound(res, message) {
        JsonView.render(res, 404, { erro: message });
    }
}
exports.JsonView = JsonView;
