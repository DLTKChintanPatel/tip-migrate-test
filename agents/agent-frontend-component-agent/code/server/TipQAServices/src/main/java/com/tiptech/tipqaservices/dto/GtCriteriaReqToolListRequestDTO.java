// LINT_TAG 3398D579BAD34F1358EB6C23E192A03225498DC033CF65D582F157DD0D4511F0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GtCriteriaReqToolListRequestDTO extends BaseRequestDTO {
    private long critSn;
    private long critRev;
    private String critCode;

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public Long getCritRev() {
        return critRev;
    }

    public void setCritRev(long critRev) {
        this.critRev = critRev;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

}
