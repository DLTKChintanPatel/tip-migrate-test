// LINT_TAG 45737B4D59785B9197072F301C5CC8B40C1EF75724248B4B9F2363BFCF5241E2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author mob
 */
public class PurchasingDetailAuditTrailResponseDTO extends BaseDTO {
    List<PurchasingDetailAuditTrailDTO> auditTrail;

    public List<PurchasingDetailAuditTrailDTO> getAuditTrail() {
        return auditTrail;
    }

    public void setAuditTrail(List<PurchasingDetailAuditTrailDTO> auditTrail) {
        this.auditTrail = auditTrail;
    }
    
}
