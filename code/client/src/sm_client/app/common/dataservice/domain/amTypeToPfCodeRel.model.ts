import { BaseInterface } from "./baseInterface.model";

export interface AmTypeToPfCodeRel extends BaseInterface {
    amType?: string;
    pfCode?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
    amTypeToPfCodeRelPk?: number;
}
