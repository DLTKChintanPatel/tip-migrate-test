import { BaseDTO } from '../dto/baseDTO.model';
export interface CommCodeLoginIdRelationDTO extends BaseDTO {
    loginId?: string;
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    departmentNumber?: string;
    title?: string;
    businessUnit?: string;
    gcommCodeToLoginRelPk?: number;
}