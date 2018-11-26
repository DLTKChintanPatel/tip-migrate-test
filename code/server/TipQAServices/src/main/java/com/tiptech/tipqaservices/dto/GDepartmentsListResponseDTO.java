// LINT_TAG A5C0CD5B73A5AD1ED6D2ACEDBAB797F19651C3C9BED9B3EC3D19C2E36FC2E608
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
