// LINT_TAG CB361CFE16747D8A59A59AAF9A60367D2FFAACBE7660F81C48981E1BC109A9A0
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
