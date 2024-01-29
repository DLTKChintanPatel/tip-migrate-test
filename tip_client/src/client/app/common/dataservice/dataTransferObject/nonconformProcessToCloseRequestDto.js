'use strict';

import BaseDto from './baseDto';

class NonconformProcessToCloseRequestDto extends BaseDto {
    controller() {
        this.attachmentGrp = null;
        this.businessUnit = null;
        this.closeMtsn = null;
        this.closureText = null;
        this.isTextRevised = null;
        this.loginId = null;
        this.masterBusinessUnit = null;
        this.ncInspector = null;
        this.ncLineClsPk = null;
        this.ncsn = null;
        this.ncStatus = null;
        this.ncWhoResp = null;
        this.notifyAuthorWhenCls = null;
        this.revision = null;
    }
}

export default NonconformProcessToCloseRequestDto;
