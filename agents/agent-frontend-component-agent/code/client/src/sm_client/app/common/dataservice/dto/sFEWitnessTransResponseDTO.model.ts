import { BaseDTO } from '../dto/baseDTO.model';
import { SfeWitnessTrans } from '../domain/sfeWitnessTrans.model';
export interface SFEWitnessTransResponseDTO extends BaseDTO {
    hasWitnessedList?: SfeWitnessTrans[];
    cancelledWitnessedList?: SfeWitnessTrans[];
}