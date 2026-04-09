"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.list = exports.queue = exports.stack = void 0;
exports.getStructureStats = getStructureStats;
const LinearStructure_1 = require("./LinearStructure");
const ListStructure_1 = require("./ListStructure");
const Queue_1 = require("./Queue");
const Stack_1 = require("./Stack");
exports.stack = new Stack_1.Stack("Pilha Principal");
exports.queue = new Queue_1.Queue("Fila Principal");
exports.list = new ListStructure_1.ListStructure("Lista Principal");
function getStructureStats() {
    return {
        totalEstruturasCriadas: LinearStructure_1.LinearStructure.getCreatedStructures(),
        estruturas: [
            {
                id: exports.stack.getId(),
                name: exports.stack.name,
                tamanho: exports.stack.getSize(),
                tipo: "pilha",
            },
            {
                id: exports.queue.getId(),
                name: exports.queue.name,
                tamanho: exports.queue.getSize(),
                tipo: "fila",
            },
            {
                id: exports.list.getId(),
                name: exports.list.name,
                tamanho: exports.list.getSize(),
                tipo: "lista",
            },
        ],
    };
}
