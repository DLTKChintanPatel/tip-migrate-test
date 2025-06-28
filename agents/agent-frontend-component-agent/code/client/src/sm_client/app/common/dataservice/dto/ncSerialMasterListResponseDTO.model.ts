import { BaseDTO } from '../dto/baseDTO.model';
import { NcSerialMaster } from '../domain/ncSerialMaster.model';
import { NcSerialCls } from '../domain/ncSerialCls.model';
import { NcSerialDisp } from '../domain/ncSerialDisp.model';
export interface NcSerialMasterListResponseDTO extends BaseDTO {
    ncSerialMasterList?: NcSerialMaster[];
    ncSerialMasterForUnassigned?: NcSerialMaster[];
    ncSerialClsList?: NcSerialCls[];
    ncSerialDispList?: NcSerialDisp[];
}