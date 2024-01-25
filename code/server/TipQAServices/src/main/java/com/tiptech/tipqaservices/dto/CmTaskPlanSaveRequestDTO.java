// LINT_TAG 8AA45D437D18E393038DE6FFA22FC9A924325C7BF8DD847CFC51CB079C7BE51F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmTaskPlanDTO;

import java.util.List;

public class CmTaskPlanSaveRequestDTO extends BaseRequestDTO {
    private long cmsn;
    private String loginId;
    private String recordBusinessUnit;
    private List<CmTaskPlanDTO> cmTaskPlans;

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getRecordBusinessUnit() {
        return recordBusinessUnit;
    }

    public void setRecordBusinessUnit(String recordBusinessUnit) {
        this.recordBusinessUnit = recordBusinessUnit;
    }

    public List<CmTaskPlanDTO> getCmTaskPlans() {
        return cmTaskPlans;
    }

    public void setCmTaskPlans(List<CmTaskPlanDTO> cmTaskPlans) {
        this.cmTaskPlans = cmTaskPlans;
    }
}