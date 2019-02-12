// LINT_TAG 8FB60944461DEF6F1B5B3C5985BA5EAD63B8BC4D7EE100AA98B7D3780A749419
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class ReassignNcResponseDTO extends BaseDTO{
    private Nonconform ncRecord;

    public Nonconform getNcRecord() {
        return ncRecord;
    }

    public void setNcRecord(Nonconform ncRecord) {
        this.ncRecord = ncRecord;
    }

    @Override
    public String toString() {
        return "ReassignNcResponseDTO{" + "ncRecord=" + ncRecord + '}';
    }
    
  
}
