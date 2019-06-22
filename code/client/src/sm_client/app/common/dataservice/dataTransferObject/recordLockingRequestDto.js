'use strict';

import BaseDto from './baseDto';

class RecordLockingRequestDto extends BaseDto{
    constructor() {
        super();
        this.lockSN = null;
        this.moduleCode = null;
        this.loginId = null;
        this.businessUnit = null;
    }
}

export default RecordLockingRequestDto;
