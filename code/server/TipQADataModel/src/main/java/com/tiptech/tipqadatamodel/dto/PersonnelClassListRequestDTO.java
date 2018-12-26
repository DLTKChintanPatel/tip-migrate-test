// LINT_TAG 217AFC12734E7C52FC23F8128E9401253B5A04F08A0FD7C24B008208F23E55CE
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
