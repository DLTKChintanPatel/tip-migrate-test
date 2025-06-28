import { BaseDTO } from '../dto/baseDTO.model';
import { GWorkOrdersPickList } from '../domain/gWorkOrdersPickList.model';
export interface WoPickListResponseDTO extends BaseDTO {
    gWoPickList?: GWorkOrdersPickList[];
}