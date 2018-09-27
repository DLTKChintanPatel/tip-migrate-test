// LINT_TAG 9768E3EA55840E1F3B298F15956305886732470A20A6B883491ECEDFEE185D32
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
