import {GProcessCodes} from "../domain/gProcessCodes.model";

export interface IpRecordToProcDTO extends GProcessCodes {
      ipRecordToProcPk ?: number;
      whoModified ?: number;
      dateModified ?: Date;
      modified ?: boolean;
}
