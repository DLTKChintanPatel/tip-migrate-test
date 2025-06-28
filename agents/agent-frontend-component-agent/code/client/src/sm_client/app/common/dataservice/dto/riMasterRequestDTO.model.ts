import { RequestDTO } from '../dto/requestDTO.model';
export interface RiMasterRequestDTO extends RequestDTO {
    businessUnit?: string;
    risn?: number;
    use?: string;
}