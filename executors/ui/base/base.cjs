



/**
 * @typedef {import("@kyo-kan/engine/protocol/types").Executor.WithEnter} WithEnter
 * @implements {WithEnter} 
 */
class UIBase {
    /**
     * 
     * @param {string} uiType 
     */
    constructor(uiType) {
        this.uiType = uiType

    }
    /**
     * @typedef {import("../../../api/reporter/protocol").ReporterBase} ReporterBase
     * @param {import("@kyo-kan/engine/protocol/classes").Context<ReporterBase>} context
     * @param {any} request
     * @param {{fixded:any} | {bordKey:string}} options
     */
    enter(context, request, options) {
        let message
        if ('fixed' in options) {
            message = options.fixed


        }
        else {
            message = context.bords.getCurrentWorkflow()[options.bordKey]
        }
        context.reporter.sendMessage({ message, uiType: this.uiType })


    }
}


module.exports = { UIBase }