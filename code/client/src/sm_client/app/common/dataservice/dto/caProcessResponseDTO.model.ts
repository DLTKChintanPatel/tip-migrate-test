import { BaseDTO } from '../dto/baseDTO.model';
import { Correct } from '../domain/correct.model';
import { CalineCaCo } from '../domain/calineCaCo.model';
import { CalineCls } from '../domain/calineCls.model';
import { GApprGroupsToLoginRel } from '../domain/gApprGroupsToLoginRel.model';

export interface CaProcessResponseDTO extends BaseDTO {
    caRecord?: Correct;
    calineCaCo?: CalineCaCo[];
    calineCls?: CalineCls[];
    isCreateApprovalGroup?: boolean;
    loginIdList?: GApprGroupsToLoginRel[];
}