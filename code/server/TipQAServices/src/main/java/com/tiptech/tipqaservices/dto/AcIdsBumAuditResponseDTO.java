// LINT_TAG 56AB03398C023F39DAE0CA60DA21825B17FD430D6E7171BCC58BA02AAF0D41EB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcIdsBumAudit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class AcIdsBumAuditResponseDTO extends BaseDTO{
    private List<AcIdsBumAudit> acIdsBumAuditList;

    public void setAcIdsBumAuditList(List<AcIdsBumAudit> acIdsBumAuditList) {
        this.acIdsBumAuditList = acIdsBumAuditList;
    }

    public List<AcIdsBumAudit> getAcIdsBumAuditList() {
        return acIdsBumAuditList;
    }
}
