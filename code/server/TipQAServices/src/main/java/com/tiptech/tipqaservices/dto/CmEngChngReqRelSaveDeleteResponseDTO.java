// LINT_TAG 7C93C49B6AD51B9FF0CC6CBD7AB5A4728FFE8D1AC782EC5F5472D83FD2F83726
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmEngChngReqRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class CmEngChngReqRelSaveDeleteResponseDTO extends BaseDTO {
    CmEngChngReqRelDTO cmEngChngReqRel;

    public CmEngChngReqRelDTO getCmEngChngReqRel() {
        return cmEngChngReqRel;
    }

    public void setCmEngChngReqRel(CmEngChngReqRelDTO cmEngChngReqRel) {
        this.cmEngChngReqRel = cmEngChngReqRel;
    }
}
