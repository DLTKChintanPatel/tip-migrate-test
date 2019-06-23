// LINT_TAG AE661F727B42A44B00E586C48515D85843473706DA5682912319D393F8623400

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class IpCriteriaReqToolListRequestDTO extends BaseRequestDTO{
    private Long critSn;
    private String critCode;
    private long critRev;

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public long getCritRev() {
        return critRev;
    }

    public void setCritRev(long critRev) {
        this.critRev = critRev;
    }
    
}
