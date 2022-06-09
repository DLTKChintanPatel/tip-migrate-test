import { BaseInterface } from "../domain/baseInterface.model";

export interface EndUsePartModelLoginRelationDTO extends BaseInterface {
    modelNumber?: string;
    loginId?: string;
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    departmentNumber?: string;
    title?: string;
    businessUnit?: string;
    emailRecipient?: string;
    GModelToLoginidRelPk?: number;
}