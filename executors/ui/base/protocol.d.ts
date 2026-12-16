export type UIMessage<MessageType> = {
    UIType: string,
    message: MessageType
}

export type OptionsScema<MessageType> = {
    {
    fixded: MessageType
} | {
    bordKey: string
}
}