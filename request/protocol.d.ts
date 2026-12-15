export interface PresetRequest<RequestType = any, BinaryType> {
    getRequest: () => RequestType
    getBinary: () => Promise<BinaryType> | BinaryType

}