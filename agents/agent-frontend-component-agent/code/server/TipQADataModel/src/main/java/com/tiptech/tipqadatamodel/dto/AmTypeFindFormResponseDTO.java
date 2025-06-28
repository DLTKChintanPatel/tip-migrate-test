// LINT_TAG AF909F593ADF4DF9E7AAFD1E9EB3748D047E5FE91147D2CB6C3208A1D7F020
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmType;
import java.util.List;

/**
 *
 * @author rs
 */
public class AmTypeFindFormResponseDTO extends BaseDTO{
    
    private List<AmType> auditTypeList;

    public List<AmType> getAuditTypeList() {
        return auditTypeList;
    }

    public void setAuditTypeList(List<AmType> auditTypeList) {
        this.auditTypeList = auditTypeList;
    }
}
