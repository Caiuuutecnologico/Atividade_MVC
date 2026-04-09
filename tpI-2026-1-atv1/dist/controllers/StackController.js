"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StackController = void 0;
const instances_1 = require("../models/instances");
const JsonView_1 = require("../views/JsonView");
const StructureView_1 = require("../views/StructureView");
class StackController {
    add(req, res) {
        const { item } = req.body;
        if (item === undefined) {
            JsonView_1.JsonView.badRequest(res, "Informe o campo 'item' no corpo da requisição.");
            return;
        }
        instances_1.stack.add(item);
        StructureView_1.StructureView.renderCreated(res, "Item adicionado na pilha.");
    }
    remove(_req, res) {
        const removed = instances_1.stack.remove();
        if (removed === undefined) {
            JsonView_1.JsonView.notFound(res, "A pilha está vazia.");
            return;
        }
        StructureView_1.StructureView.renderRemoved(res, removed);
    }
    peek(_req, res) {
        const top = instances_1.stack.peek();
        if (top === undefined) {
            JsonView_1.JsonView.notFound(res, "A pilha está vazia.");
            return;
        }
        StructureView_1.StructureView.renderItem(res, "topo", top);
    }
    getAll(_req, res) {
        StructureView_1.StructureView.renderCollection(res, {
            id: instances_1.stack.getId(),
            name: instances_1.stack.name,
            tamanho: instances_1.stack.getSize(),
            itens: instances_1.stack.getItems(),
        });
    }
    clear(_req, res) {
        instances_1.stack.clear();
        StructureView_1.StructureView.renderCleared(res, "Pilha limpa com sucesso.");
    }
}
exports.StackController = StackController;
