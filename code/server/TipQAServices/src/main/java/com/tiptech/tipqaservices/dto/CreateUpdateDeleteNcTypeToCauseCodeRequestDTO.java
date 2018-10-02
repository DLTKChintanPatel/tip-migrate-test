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
