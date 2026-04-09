"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StructureView = void 0;
const JsonView_1 = require("./JsonView");
class StructureView {
    static renderCreated(res, message) {
        JsonView_1.JsonView.created(res, { mensagem: message });
    }
    static renderCleared(res, message) {
        JsonView_1.JsonView.ok(res, { mensagem: message });
    }
    static renderRemoved(res, removed, index) {
        JsonView_1.JsonView.ok(res, index === undefined ? { removido: removed } : { removido: removed, indice: index });
    }
    static renderItem(res, key, item, index) {
        JsonView_1.JsonView.ok(res, index === undefined ? { [key]: item } : { indice: index, [key]: item });
    }
    static renderCollection(res, details) {
        JsonView_1.JsonView.ok(res, {
            estrutura: {
                id: details.id,
                name: details.name,
            },
            tamanho: details.tamanho,
            itens: details.itens,
        });
    }
}
exports.StructureView = StructureView;
