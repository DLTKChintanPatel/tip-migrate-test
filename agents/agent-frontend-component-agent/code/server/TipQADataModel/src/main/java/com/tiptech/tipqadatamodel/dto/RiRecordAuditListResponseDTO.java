// LINT_TAG 8FDCC4B149B9218A053CEE1C56977BC5C449A792742FE3F4619B701BB612860D
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiRecordAudit;
import java.util.List;

public class RiRecordAuditListResponseDTO extends BaseDTO {

    private List<RiRecordAudit> auditList;

    public RiRecordAuditListResponseDTO() {
    }

    public List<RiRecordAudit> getAuditList() {
        return auditList;
    }

    public void setAuditList(List<RiRecordAudit> auditList) {
        this.auditList = auditList;
    }

}
