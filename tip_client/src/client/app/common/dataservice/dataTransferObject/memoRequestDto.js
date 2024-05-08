'use strict';

import UserLoginResponseDto from './userLoginResponseDto';

class MemoRequestDto extends UserLoginResponseDto {
    constructor() {
        super();
        this.moduleType = null;
        this.rStatus = null;
        this.mtsn = null;
    }
}

export default MemoRequestDto;
