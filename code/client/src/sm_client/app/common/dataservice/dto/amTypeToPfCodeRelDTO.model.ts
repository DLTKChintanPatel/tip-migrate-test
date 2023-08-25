import { AmTypeToPfCodeRel } from "../domain/amTypeToPfCodeRel.model";

export interface AmTypeToPfCodeRelDTO extends AmTypeToPfCodeRel {
    description?: string;
    pfCodeStaus?: string;
}