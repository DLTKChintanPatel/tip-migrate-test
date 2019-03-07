// LINT_TAG F55F4D2737C1BA9CDD5459C8B331802B8FB1177475A1140CD6468C6C389A64D1
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class AuditFindFormResponseDTO extends BaseDTO{
    private List<AuditFindFormDTO> auditList;

    public void setAuditList(List<AuditFindFormDTO> auditList) {
        this.auditList = auditList;
    }

    public List<AuditFindFormDTO> getAuditList() {
        return auditList;
    }
}
