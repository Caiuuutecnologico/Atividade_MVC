"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueueController = void 0;
const instances_1 = require("../models/instances");
const JsonView_1 = require("../views/JsonView");
const StructureView_1 = require("../views/StructureView");
class QueueController {
    add(req, res) {
        const { item } = req.body;
        if (item === undefined) {
            JsonView_1.JsonView.badRequest(res, "Informe o campo 'item' no corpo da requisição.");
            return;
        }
        instances_1.queue.add(item);
        StructureView_1.StructureView.renderCreated(res, "Item adicionado na fila.");
    }
    remove(_req, res) {
        const removed = instances_1.queue.remove();
        if (removed === undefined) {
            JsonView_1.JsonView.notFound(res, "A fila está vazia.");
            return;
        }
        StructureView_1.StructureView.renderRemoved(res, removed);
    }
    peek(_req, res) {
        const front = instances_1.queue.peek();
        if (front === undefined) {
            JsonView_1.JsonView.notFound(res, "A fila está vazia.");
            return;
        }
        StructureView_1.StructureView.renderItem(res, "frente", front);
    }
    getAll(_req, res) {
        StructureView_1.StructureView.renderCollection(res, {
            id: instances_1.queue.getId(),
            name: instances_1.queue.name,
            tamanho: instances_1.queue.getSize(),
            itens: instances_1.queue.getItems(),
        });
    }
    clear(_req, res) {
        instances_1.queue.clear();
        StructureView_1.StructureView.renderCleared(res, "Fila limpa com sucesso.");
    }
}
exports.QueueController = QueueController;
