'use strict';

import BaseDto from './baseDto';

class NonconformanceGetRequestDto extends BaseDto {
    constructor() {
        super();

        this.ncsn = null;
        this.ncnumber = null;
        this.loginId = null;
        this.businessUnit = null;
    }
}

export default NonconformanceGetRequestDto;
