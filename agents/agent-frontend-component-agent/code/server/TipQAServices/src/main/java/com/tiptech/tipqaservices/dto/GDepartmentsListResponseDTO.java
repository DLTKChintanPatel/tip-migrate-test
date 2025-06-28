// LINT_TAG B942DAF76F8F9A27755512AA82A7C2756C689E413235237CCDF633C77DE322EE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDepartments;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Ryali
 */
public class GDepartmentsListResponseDTO extends BaseDTO {
    
    private List<GDepartments> GDepartmentsList;

    public GDepartmentsListResponseDTO() {
    }

    public List<GDepartments> getGDepartmentsList() {
        return GDepartmentsList;
    }

    public void setGDepartmentsList(List<GDepartments> GDepartmentsList) {
        this.GDepartmentsList = GDepartmentsList;
    }
    
    
}
