// LINT_TAG E3B2EA0B61E352CA90D708FB031C3E40626888A84721035284EF08C38029D1DA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AcIdsDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class AcIdsAuditResponseDTO extends BaseDTO{
    private List<AcIdsDTO> acIdsAuditList;

    public void setAcIdsAuditList(List<AcIdsDTO> acIdsAuditList) {
        this.acIdsAuditList = acIdsAuditList;
    }

    public List<AcIdsDTO> getAcIdsAuditList() {
        return acIdsAuditList;
    }
}
