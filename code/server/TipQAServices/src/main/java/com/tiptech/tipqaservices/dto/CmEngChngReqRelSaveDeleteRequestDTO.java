// LINT_TAG AC09D6BCF9B3AAF755E10DFE5E0704767A9C04CCC431AECCEE445A3B251302CB

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmEngChngReqRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmEngChngReqRelSaveDeleteRequestDTO extends BaseRequestDTO {
    private String isDeleting;
    private CmEngChngReqRelDTO cmEngChngReqRel;

    public String getIsDeleting() {
        return isDeleting;
    }

    public void setIsDeleting(String isDeleting) {
        this.isDeleting = isDeleting;
    }

    public CmEngChngReqRelDTO getCmEngChngReqRel() {
        return cmEngChngReqRel;
    }

    public void setCmEngChngReqRel(CmEngChngReqRelDTO cmEngChngReqRel) {
        this.cmEngChngReqRel = cmEngChngReqRel;
    }
}