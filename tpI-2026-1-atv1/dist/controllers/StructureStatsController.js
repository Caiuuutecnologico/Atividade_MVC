"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StructureStatsController = void 0;
const instances_1 = require("../models/instances");
const StatsView_1 = require("../views/StatsView");
class StructureStatsController {
    getStats(_req, res) {
        const stats = (0, instances_1.getStructureStats)();
        StatsView_1.StatsView.render(res, stats.totalEstruturasCriadas, stats.estruturas);
    }
}
exports.StructureStatsController = StructureStatsController;
