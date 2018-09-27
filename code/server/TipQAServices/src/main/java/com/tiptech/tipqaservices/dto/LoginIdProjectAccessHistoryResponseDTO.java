// LINT_TAG 9197DF67EBDAE1B61DFE8B69D2F14F8ED0B034ADC37119315D2DC699F8BA7A6A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GProjectIdRelAudit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class LoginIdProjectAccessHistoryResponseDTO extends BaseDTO {
    List<GProjectIdRelAudit> gProjectIdRelAuditList;

    public List<GProjectIdRelAudit> getgProjectIdRelAuditList() {
        return gProjectIdRelAuditList;
    }

    public void setgProjectIdRelAuditList(List<GProjectIdRelAudit> gProjectIdRelAuditList) {
        this.gProjectIdRelAuditList = gProjectIdRelAuditList;
    }
}
