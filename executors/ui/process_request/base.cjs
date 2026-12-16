const { UIBase } = require("../base/base.cjs")

/**
 * @typedef {import("@kyo-kan/engine/protocol/types").Executor.WithEnter} WithEnter
 * @implements {WithEnter} 
 */
class ProcessRequestBase extends UIBase {

    /**
     * @typedef {import("../../api/reporter/protocol").ReporterBase} ReporterBase
     * @param {import("@kyo-kan/engine/protocol/classes").Context<ReporterBase>} context
     * @param {any} request
     * @param {{fixded:any} | {bordKey:string}} options
     */
    enter(context, request, options) {
        super.enter(context)
        context.states.controll.setExecuteMode('wait')
        context.states.controll.setCallback('process')


    }
    /**
     * @typedef {import("../../api/reporter/protocol").ReporterBase} ReporterBase
     * @param {import("@kyo-kan/engine/protocol/classes").Context<ReporterBase>} context
     * @param {import("../../../request/protocol").PresetRequest} request
     * @param {{responseKey?:string}} options
     */
    process(context, request, options) {
        if ('responseKey' in options === true) {
            const data = { [options.responseKey]: request.getRequest() }
            data[options.responseKey] = request.getRequest()
            context.bords.updateCurrentWorkflowBord(data, false)


        }
        else {
            context.bords.updateCurrentExecutorBord(request.getRequest())
        }



    }
}


module.exports = { ProcessRequestBase }