// LINT_TAG F932E5F79807512D7385825456E923DF25D35D3FC3ADC60AA30AE14CD89042C6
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
