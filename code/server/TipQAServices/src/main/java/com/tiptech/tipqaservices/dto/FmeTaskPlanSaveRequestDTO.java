// LINT_TAG 43F271BC2901BECFDF073B6D8C25A8F9074280828E5DEFD28F1203EF107F3546
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FmeTaskPlanDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class FmeTaskPlanSaveRequestDTO extends BaseRequestDTO {
    private long fmesn;
    private String loginId;
    private String recordBusinessUnit;
    private List<FmeTaskPlanDTO> fmeTaskPlans;

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public List<FmeTaskPlanDTO> getFmeTaskPlans() {
        return fmeTaskPlans;
    }

    public void setFmeTaskPlans(List<FmeTaskPlanDTO> fmeTaskPlans) {
        this.fmeTaskPlans = fmeTaskPlans;
    }

    public String getRecordBusinessUnit() {
        return recordBusinessUnit;
    }

    public void setRecordBusinessUnit(String recordBusinessUnit) {
        this.recordBusinessUnit = recordBusinessUnit;
    }
}