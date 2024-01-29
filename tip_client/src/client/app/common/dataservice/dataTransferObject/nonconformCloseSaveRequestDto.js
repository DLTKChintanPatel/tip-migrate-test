'use strict';

import BaseDto from './baseDto';

class NonconformCloseSaveRequestDto extends BaseDto {
    controller() {
        this.attachmentGrp = null;
        this.businessUnit = null;
        this.closeMtsn = null;
        this.closureText = null;
        this.isTextRevised = null;
        this.loginId = null;
        this.ncLineClsPk = null;
        this.ncsn = null;
        this.revision = null;
    }
}

export default NonconformCloseSaveRequestDto;
