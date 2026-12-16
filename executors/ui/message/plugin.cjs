const { UIBase } = require("../base/base.cjs")



/**
 * @typedef {import("@kyo-kan/engine/protocol/types").Executor.WithEnter} WithEnter
 * @implements {WithEnter} 
 */
class Plugin extends UIBase {
    constructor() {
        super('message')
    }
}


module.exports = { Plugin }
