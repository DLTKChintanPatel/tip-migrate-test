/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.PersonnelIdResponseDTO;

/**
 *
 * @author Dhaivat
 */
public class PersonnelIdRecordResponseDTO extends BaseDTO{
    private PersonnelIdResponseDTO personnelMasterRecord;

    public PersonnelIdResponseDTO getPersonnelMasterRecord() {
        return personnelMasterRecord;
    }

    public void setPersonnelMasterRecord(PersonnelIdResponseDTO personnelMasterRecord) {
        this.personnelMasterRecord = personnelMasterRecord;
    }
    
    
}
