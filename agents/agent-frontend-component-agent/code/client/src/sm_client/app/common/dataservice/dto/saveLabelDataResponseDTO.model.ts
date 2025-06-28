import { BaseDTO } from '../dto/baseDTO.model';
import { LabelIpInsp } from '../domain/labelIpInsp.model';
import { LabelRiInsp } from '../domain/labelRiInsp.model';
import { LabelCheckOutToolNum } from '../domain/labelCheckOutToolNum.model';
import { LabelGtCal } from '../domain/labelGtCal.model';
import { LabelNcDfct } from '../domain/labelNcDfct.model';
export interface SaveLabelDataResponseDTO extends BaseDTO {
    businessUnit?: string;
    labelIpInsp?: LabelIpInsp;
    labelRiInsp?: LabelRiInsp;
    labelCheckOutToolNumList?: LabelCheckOutToolNum[];
    labelGtCal?: LabelGtCal;
    labelNcDfct?: LabelNcDfct;
}