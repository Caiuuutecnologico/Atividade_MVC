"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatsView = void 0;
const JsonView_1 = require("./JsonView");
class StatsView {
    static render(res, totalEstruturasCriadas, estruturas) {
        JsonView_1.JsonView.ok(res, {
            totalEstruturasCriadas,
            estruturas,
        });
    }
}
exports.StatsView = StatsView;
