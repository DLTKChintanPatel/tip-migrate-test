// LINT_TAG EB45D6A34C8E4817156810BA3B1C0E695F7F8F64C45DD491A40BC688CDFF3A99
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class PersonnelTypeListRequestDTO extends BaseRequestDTO{
    private String personnelType;
    private String personnelTypeDesc;

    public String getPersonnelType() {
        return personnelType;
    }

    public void setPersonnelType(String personnelType) {
        this.personnelType = personnelType;
    }

    public String getPersonnelTypeDesc() {
        return personnelTypeDesc;
    }

    public void setPersonnelTypeDesc(String personnelTypeDesc) {
        this.personnelTypeDesc = personnelTypeDesc;
    }
}
