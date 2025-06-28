// LINT_TAG 81E1DC88AC96D0A39C6F370E437F149682C0DFF46F59902A7AECD6FA568F95EC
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
public class PersonnelClassListRequestDTO extends BaseRequestDTO{
    private String personnelClass;
    private String personnelClassDesc;

    public String getPersonnelClass() {
        return personnelClass;
    }

    public void setPersonnelClass(String personnelClass) {
        this.personnelClass = personnelClass;
    }

    public String getPersonnelClassDesc() {
        return personnelClassDesc;
    }

    public void setPersonnelClassDesc(String personnelClassDesc) {
        this.personnelClassDesc = personnelClassDesc;
    }
    
}
