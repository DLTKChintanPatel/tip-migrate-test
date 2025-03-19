import {GProcessCodes} from "../domain/gProcessCodes.model";

export interface IpRecordToProcDTO extends GProcessCodes {
      ipRecordToProcPk ?: number;
      whoModified ?: string;
      dateModified ?: Date;
      modified ?: boolean;
}
