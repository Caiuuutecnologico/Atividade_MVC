"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListController = void 0;
const instances_1 = require("../models/instances");
const JsonView_1 = require("../views/JsonView");
const StructureView_1 = require("../views/StructureView");
class ListController {
    add(req, res) {
        const { item } = req.body;
        if (item === undefined) {
            JsonView_1.JsonView.badRequest(res, "Informe o campo 'item' no corpo da requisição.");
            return;
        }
        instances_1.list.add(item);
        StructureView_1.StructureView.renderCreated(res, "Item adicionado na lista.");
    }
    remove(_req, res) {
        const removed = instances_1.list.remove();
        if (removed === undefined) {
            JsonView_1.JsonView.notFound(res, "A lista está vazia.");
            return;
        }
        StructureView_1.StructureView.renderRemoved(res, removed);
    }
    removeAt(req, res) {
        const index = Number(req.params.index);
        if (Number.isNaN(index)) {
            JsonView_1.JsonView.badRequest(res, "O parâmetro index deve ser um número.");
            return;
        }
        const removed = instances_1.list.removeAt(index);
        if (removed === undefined) {
            JsonView_1.JsonView.notFound(res, "Índice inválido para remoção.");
            return;
        }
        StructureView_1.StructureView.renderRemoved(res, removed, index);
    }
    getAt(req, res) {
        const index = Number(req.params.index);
        if (Number.isNaN(index)) {
            JsonView_1.JsonView.badRequest(res, "O parâmetro index deve ser um número.");
            return;
        }
        const item = instances_1.list.getAt(index);
        if (item === undefined) {
            JsonView_1.JsonView.notFound(res, "Índice inválido para consulta.");
            return;
        }
        StructureView_1.StructureView.renderItem(res, "item", item, index);
    }
    peek(_req, res) {
        const last = instances_1.list.peek();
        if (last === undefined) {
            JsonView_1.JsonView.notFound(res, "A lista está vazia.");
            return;
        }
        StructureView_1.StructureView.renderItem(res, "ultimo", last);
    }
    getAll(_req, res) {
        StructureView_1.StructureView.renderCollection(res, {
            id: instances_1.list.getId(),
            name: instances_1.list.name,
            tamanho: instances_1.list.getSize(),
            itens: instances_1.list.getItems(),
        });
    }
    clear(_req, res) {
        instances_1.list.clear();
        StructureView_1.StructureView.renderCleared(res, "Lista limpa com sucesso.");
    }
}
exports.ListController = ListController;
