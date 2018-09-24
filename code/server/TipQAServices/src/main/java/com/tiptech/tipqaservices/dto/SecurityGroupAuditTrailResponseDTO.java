package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SecurityGroupAuditTrailDTO;
import java.util.List;

public class SecurityGroupAuditTrailResponseDTO extends BaseDTO{
    private List<SecurityGroupAuditTrailDTO> auditTrail;

    public List<SecurityGroupAuditTrailDTO> getAuditTrail() {
        return auditTrail;
    }

    public void setAuditTrail(List<SecurityGroupAuditTrailDTO> auditTrail) {
        this.auditTrail = auditTrail;
    }
    
}
