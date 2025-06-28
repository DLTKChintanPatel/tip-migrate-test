/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcTypDisCdRel;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CreateUpdateDeleteNcTypeToDispCodeRequestDTO {
    private List<NcTypDisCdRel> ncTypeToDispCodeRelationList;
    private String businessUnit;

    public List<NcTypDisCdRel> getNcTypeToDispCodeRelationList() {
        return ncTypeToDispCodeRelationList;
    }

    public void setNcTypeToDispCodeRelationList(List<NcTypDisCdRel> ncTypeToDispCodeRelationList) {
        this.ncTypeToDispCodeRelationList = ncTypeToDispCodeRelationList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
}
