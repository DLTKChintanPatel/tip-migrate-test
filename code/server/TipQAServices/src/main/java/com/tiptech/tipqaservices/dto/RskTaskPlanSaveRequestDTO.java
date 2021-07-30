// LINT_TAG 3B170499104BBD966D151AE4660F79E375940710452ADC2330C7F2A115DA5D12
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTaskPlanDTO;

import java.util.List;

public class RskTaskPlanSaveRequestDTO extends BaseRequestDTO {
    private long rsksn;
    private String loginId;
    private String recordBusinessUnit;
    private List<RskTaskPlanDTO> rskTaskPlans;

    public long getRsksn() {
        return rsksn;
    }

    public void setRsksn(long rsksn) {
        this.rsksn = rsksn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public List<RskTaskPlanDTO> getRskTaskPlans() {
        return rskTaskPlans;
    }

    public void setRskTaskPlans(List<RskTaskPlanDTO> rskTaskPlans) {
        this.rskTaskPlans = rskTaskPlans;
    }

    public String getRecordBusinessUnit() {
        return recordBusinessUnit;
    }

    public void setRecordBusinessUnit(String recordBusinessUnit) {
        this.recordBusinessUnit = recordBusinessUnit;
    }
}