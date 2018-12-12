// LINT_TAG D1B2DDE9988A77165956AA7DDD33C8CFA1F25BA10BF974FFAFC99AD36F4989EB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SpcSubgroupListRequestDTO extends BaseRequestDTO {

    private Long critSn;

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }
}
