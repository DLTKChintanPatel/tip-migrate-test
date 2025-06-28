import { BaseDTO } from '../dto/baseDTO.model';
import { EventPartNumberRelDTO } from '../dto/eventPartNumberRelDTO.model';
export interface GetEventPartNumberRelListResponseDTO extends BaseDTO {
    eventPartNumberRelList?: EventPartNumberRelDTO[];
}