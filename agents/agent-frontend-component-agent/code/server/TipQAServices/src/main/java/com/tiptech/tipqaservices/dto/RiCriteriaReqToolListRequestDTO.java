// LINT_TAG 36B95A291E36330DBFAB617E5D6FC460C243349BF04BEEF3673AE1C9F9275DF5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class RiCriteriaReqToolListRequestDTO extends BaseRequestDTO{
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



