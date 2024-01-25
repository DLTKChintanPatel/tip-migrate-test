// LINT_TAG F17FED0860E5F4AF5575DAFFE9B945B3E90CE4D09A64AC7635D0E9245B67EE1F
package com.tiptech.tipqaservices.domain;

import com.tiptech.tipqadatamodel.domain.AcIdAssociationAudit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class AcIdAssociationAuditResponseDTO extends BaseDTO{
    private List<AcIdAssociationAudit> associationAuditRecords;

    public List<AcIdAssociationAudit> getAssociationAuditRecords() {
        return associationAuditRecords;
    }

    public void setAssociationAuditRecords(List<AcIdAssociationAudit> associationAuditRecords) {
        this.associationAuditRecords = associationAuditRecords;
    }
}
