// LINT_TAG 1FE8B7E7ECDDF901F19F1A8AE50E41EC40D162E5E4B8B0CA95F7698DB0A1A4E1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcTypeCcCdRel;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CreateUpdateDeleteNcTypeToCauseCodeRequestDTO {
    private List<NcTypeCcCdRel> ncTypeToCauseCodeRelationList;
    private String businessUnit;

    public List<NcTypeCcCdRel> getNcTypeToCauseCodeRelationList() {
        return ncTypeToCauseCodeRelationList;
    }

    public void setNcTypeToCauseCodeRelationList(List<NcTypeCcCdRel> ncTypeToCauseCodeRelationList) {
        this.ncTypeToCauseCodeRelationList = ncTypeToCauseCodeRelationList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
}
