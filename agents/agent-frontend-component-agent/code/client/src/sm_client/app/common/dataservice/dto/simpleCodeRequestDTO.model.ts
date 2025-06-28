import { BaseDTO } from '../dto/baseDTO.model';
export interface SimpleCodeRequestDTO extends BaseDTO {
    loginid?: string;
    businessUnit?: string;
    useRelation?: string;
    typeCode?: string;
}