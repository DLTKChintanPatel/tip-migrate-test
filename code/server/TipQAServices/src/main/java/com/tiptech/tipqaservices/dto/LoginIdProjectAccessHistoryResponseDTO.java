// LINT_TAG C1DB54C1B151B4CB8EB755A03EF080C63946762E8EF49932327AFF73608D5F98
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
