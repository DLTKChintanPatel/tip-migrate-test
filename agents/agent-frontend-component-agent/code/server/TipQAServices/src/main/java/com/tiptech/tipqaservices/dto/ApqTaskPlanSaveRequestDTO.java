// LINT_TAG 3B170499104BBD966D151AE4660F79E375940710452ADC2330C7F2A115DA5D12
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ApqTaskPlanSaveRequestDTO extends BaseRequestDTO {
    private long apqsn;
    private String loginId;
    private String recordBusinessUnit;
    private List<ApqTaskPlanDTO> apqTaskPlans;

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public List<ApqTaskPlanDTO> getApqTaskPlans() {
        return apqTaskPlans;
    }

    public void setApqTaskPlans(List<ApqTaskPlanDTO> apqTaskPlans) {
        this.apqTaskPlans = apqTaskPlans;
    }

    public String getRecordBusinessUnit() {
        return recordBusinessUnit;
    }

    public void setRecordBusinessUnit(String recordBusinessUnit) {
        this.recordBusinessUnit = recordBusinessUnit;
    }
}