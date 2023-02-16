import { BaseDTO } from '../dto/baseDTO.model';
import { SfeWorkOrderPriority } from '../domain/sfeWorkOrderPriority.model';
export interface GetSfeWorkOrderPriorityListResponseDTO extends BaseDTO {
    sfeWorkOrderPriorityList?: SfeWorkOrderPriority[];
}