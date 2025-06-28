// LINT_TAG CD80BCB46A73045B7A3AFA8B972A70DD117D92AA1A45FFE1635E8E49E03FFFEE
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
