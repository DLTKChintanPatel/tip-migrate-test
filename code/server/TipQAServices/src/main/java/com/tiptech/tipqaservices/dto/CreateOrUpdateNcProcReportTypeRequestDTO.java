/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcTypeRptTypeRel;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CreateOrUpdateNcProcReportTypeRequestDTO {
    private List<NcTypeRptTypeRel> ncTypeToNcProcessTypeList;
    private String businessUnit;

    public List<NcTypeRptTypeRel> getNcTypeToNcProcessTypeList() {
        return ncTypeToNcProcessTypeList;
    }

    public void setNcTypeToNcProcessTypeList(List<NcTypeRptTypeRel> ncTypeToNcProcessTypeList) {
        this.ncTypeToNcProcessTypeList = ncTypeToNcProcessTypeList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
}
