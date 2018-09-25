// LINT_TAG 6256666C5F7F3296D43E83DB63A3EDEC47D535C764007A73C15DDCDF14A5E73A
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
