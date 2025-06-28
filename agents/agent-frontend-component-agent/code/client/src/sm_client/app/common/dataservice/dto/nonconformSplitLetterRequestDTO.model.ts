import { RequestDTO } from '../dto/requestDTO.model';
import { Ncline } from '../domain/ncline.model';
export interface NonconformSplitLetterRequestDTO extends RequestDTO {
    ncsn?: number;
    businessUnit?: string;
    splitList?: Ncline[];
    splitFromDisposition?: boolean;
    newNcQuantity?: number;
    copyNcTaskPlan?: boolean;
}