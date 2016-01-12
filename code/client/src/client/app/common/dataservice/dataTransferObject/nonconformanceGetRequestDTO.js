'use strict';

import BaseDto from './baseDto';

class NonconformanceGetRequestDTO {
    constructor() {
        this.ncsn = null;
        this.ncnumber = null;
        this.loginId = null;
        this.businessUnit = null;
    }
}

export default NonconformanceGetRequestDTO;
