/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDepartments;
import java.util.List;

/**
 *
 * @author Anand
 */
public class FindFormDepartmentListResponseDTO extends BaseDTO{
    
    private List<GDepartments> departmentList;

    public List<GDepartments> getDepartmentList() {
        return departmentList;
    }

    public void setDepartmentList(List<GDepartments> departmentList) {
        this.departmentList = departmentList;
    }
    
}
