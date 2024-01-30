/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class PersonnelIdFindFormResponseListDTO extends BaseDTO{
    private List<PersonnelIdResponseDTO> personnelIdList;

    public List<PersonnelIdResponseDTO> getPersonnelIdList() {
        return personnelIdList;
    }

    public void setPersonnelIdList(List<PersonnelIdResponseDTO> personnelIdList) {
        this.personnelIdList = personnelIdList;
    }
    
    
}
