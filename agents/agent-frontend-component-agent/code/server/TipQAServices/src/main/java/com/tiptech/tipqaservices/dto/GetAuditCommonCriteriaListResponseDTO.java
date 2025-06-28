/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmCommCrit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetAuditCommonCriteriaListResponseDTO extends BaseDTO{
    private List<AmCommCrit> auditCommonCriteriaList;

    public List<AmCommCrit> getAuditCommonCriteriaList() {
        return auditCommonCriteriaList;
    }

    public void setAuditCommonCriteriaList(List<AmCommCrit> auditCommonCriteriaList) {
        this.auditCommonCriteriaList = auditCommonCriteriaList;
    }
    
}
