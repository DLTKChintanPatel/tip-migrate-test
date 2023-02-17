import { BaseDTO } from '../dto/baseDTO.model';
export interface RskTypePotAreaOfImpactRelDTO extends BaseDTO {
    rskTypePotAreaOfImpactPk?: number;
    rskType?: string;
    potentialAreasOfImpactName?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}