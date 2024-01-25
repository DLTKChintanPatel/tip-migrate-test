// LINT_TAG A11443B836703043C7F30A9D93A3BC43C097D8708615287B2A9D5B8C805A7C6B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiPoLineItemAudit;
import java.util.List;

/**
 *
 * @author mob
 */
public class FullPurchasingDetailAuditTrailResponseDTO extends BaseDTO {
    List<RiPoLineItemAudit> auditTrail;

    public List<RiPoLineItemAudit> getAuditTrail() {
        return auditTrail;
    }

    public void setAuditTrail(List<RiPoLineItemAudit> auditTrail) {
        this.auditTrail = auditTrail;
    }
}
