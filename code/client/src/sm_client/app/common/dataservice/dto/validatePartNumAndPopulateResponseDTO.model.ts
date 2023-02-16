import { BaseDTO } from '../dto/baseDTO.model';
export interface validatePartNumAndPopulateResponseDTO extends BaseDTO {
    partRevision?: string;
    snPattern?: string;
    partStdCost?: number;
    partPlanner?: string;
    prodGroup?: string;
    productSubgroup?: string;
    routeCodeSn?: string;
    fracasIdentifier?: string;
    isValid?: boolean;
    manufacturingPlanRequired?: string;
}