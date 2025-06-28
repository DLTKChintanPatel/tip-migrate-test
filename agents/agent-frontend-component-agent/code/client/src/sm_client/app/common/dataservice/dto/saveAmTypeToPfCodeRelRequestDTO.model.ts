import { AmTypeToPfCodeRelDTO } from "./amTypeToPfCodeRelDTO.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface SaveAmTypeToPfCodeRelRequestDTO extends BaseRequestDTO {
    amTypeToPfCodeRelDTO?: AmTypeToPfCodeRelDTO;
    auditType?: string;
    deleting?: boolean;
}