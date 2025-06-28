
export interface SiBaseDTO {
    loginId?: string;
    businessUnit?: string;
    risn?: number;
    message?: string;
    messageType?: MessageType;
}

enum MessageType {
    INFO,
    ERROR,
    WARNING
}
