import { RiResultLabelGenerateRequestDTO } from '../dto/riResultLabelGenerateRequestDTO.model';
export interface RiResultSerialLabelGenerateRequestDTO extends RiResultLabelGenerateRequestDTO {
    serialList?: string[];
    pdfType?: string;
}