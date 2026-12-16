const { ProcessRequestBase } = "../process_request/Base.cjs";

class Plugin extends ProcessRequestBase {
    constructor() {
        super('check')
    }
}

module.exports = { Plugin }

