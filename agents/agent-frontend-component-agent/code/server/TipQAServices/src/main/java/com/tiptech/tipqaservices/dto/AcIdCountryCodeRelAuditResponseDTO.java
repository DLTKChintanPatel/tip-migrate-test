// LINT_TAG E5E34C7F64DF4CEF40F254445B003B78730D884BFAA62138F8D9694358D01BB0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AcIdCountryCodeRelAuditDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class AcIdCountryCodeRelAuditResponseDTO extends BaseDTO{
    private List<AcIdCountryCodeRelAuditDTO> acIdCountryCodeRelAuditList;

    public void setAcIdCountryCodeRelAuditList(List<AcIdCountryCodeRelAuditDTO> acIdCountryCodeRelAuditList) {
        this.acIdCountryCodeRelAuditList = acIdCountryCodeRelAuditList;
    }

    public List<AcIdCountryCodeRelAuditDTO> getAcIdCountryCodeRelAuditList() {
        return acIdCountryCodeRelAuditList;
    }
}
