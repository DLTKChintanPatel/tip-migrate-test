import { BaseInterface } from "./baseInterface.model";
import { DmCatToAprovals } from "./dmCatToAprovals.model";



export interface DmCategory extends BaseInterface {

    dmCategoryPk?: number;
    dmCategory?: string;
    dmCategoryDesc?: string;
    rstatus?: string;
    businessUnit?: string;
    appliesToDmViewer?: string;
    dmCatToAprovalsList?: (DmCatToAprovals)[];
    revisedBy?: string;
    dateRevised?: Date;
}