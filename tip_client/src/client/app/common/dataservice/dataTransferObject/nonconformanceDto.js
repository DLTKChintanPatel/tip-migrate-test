'use strict';

import BaseNonconformanceDto from './baseNonconformanceDto';
import NcPwadmin from './ncPwadmin';

class NonconformanceDto extends BaseNonconformanceDto {
    constructor() {
        super();

        // TODO
        this.serialMaster = []; //List<TraceableElementDTO> serialMaster
        // TODO
        this.ncline = []; //List<NcLineDTO> ncline
        // TODO
        this.serialCreate = []; //List<NcSerialCreateDTO> serialCreate
        this.ncTypeObject = new NcType(); //NcType ncTypeObject
        this.ncPwadminObject = new NcPwadmin();//NcPwadmin ncPwadminObject
    }
}

export default NonconformanceDto;
