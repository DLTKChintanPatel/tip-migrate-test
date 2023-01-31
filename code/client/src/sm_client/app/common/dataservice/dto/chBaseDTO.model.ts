import { MESSAGE_TYPE } from "src/sm_client/app/components/common/enums-angular";

export interface ChBaseDTO {
    loginId?: string;
    businessUnit?: string;
    chsn?: number;
    chType?: string;
    message?: string;
    messageType?: MESSAGE_TYPE;
}
