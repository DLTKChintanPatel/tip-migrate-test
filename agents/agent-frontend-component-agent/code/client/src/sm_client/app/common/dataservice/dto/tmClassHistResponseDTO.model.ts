import { BaseDTO } from '../dto/baseDTO.model';
import { TmTrainingClassHist } from '../domain/tmTrainingClassHist.model';
export interface TmClassHistResponseDTO extends BaseDTO {
    classHist?: TmTrainingClassHist[];
}