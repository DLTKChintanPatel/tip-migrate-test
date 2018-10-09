/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcTypDefCdRel;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CreateUpdateDeleteNcTypeToDefectCodeRequestDTO {
    private List<NcTypDefCdRel> ncTypeToDefectCodeRelationList;
    private String businessUnit;

    public List<NcTypDefCdRel> getNcTypeToDefectCodeRelationList() {
        return ncTypeToDefectCodeRelationList;
    }

    public void setNcTypeToDefectCodeRelationList(List<NcTypDefCdRel> ncTypeToDefectCodeRelationList) {
        this.ncTypeToDefectCodeRelationList = ncTypeToDefectCodeRelationList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
}
