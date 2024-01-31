/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Anand
 */
public class ReassignSiResponseDTO extends BaseDTO{
    
  private RiRecord siRecords;

    public RiRecord getSiRecords() {
        return siRecords;
    }

    public void setSiRecords(RiRecord siRecords) {
        this.siRecords = siRecords;
    }

}
