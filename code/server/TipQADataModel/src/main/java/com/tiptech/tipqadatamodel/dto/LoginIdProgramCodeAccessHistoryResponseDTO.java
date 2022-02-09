// LINT_TAG D7E175FD9F3496499AE4C31BCDB840F5FFC3ED391EB677E86B86D53BD0391349
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GProjectIdRelAudit;

import java.util.List;

public class LoginIdProgramCodeAccessHistoryResponseDTO extends BaseDTO {
    List<GProjectIdRelAudit> gProjectIdRelAuditList;

    public List<GProjectIdRelAudit> getgProjectIdRelAuditList() {
        return gProjectIdRelAuditList;
    }

    public void setgProjectIdRelAuditList(List<GProjectIdRelAudit> gProjectIdRelAuditList) {
        this.gProjectIdRelAuditList = gProjectIdRelAuditList;
    }
}
