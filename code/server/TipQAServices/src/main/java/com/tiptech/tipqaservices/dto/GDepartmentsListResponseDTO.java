// LINT_TAG 98EE332A8A0B94CE4E0C53B807A072B56BFB9E68288BCE5E936E89386F83ECA7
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
