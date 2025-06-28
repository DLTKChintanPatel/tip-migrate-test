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
public class SaveSourceInspectionRowResponseDTO extends BaseDTO{
    
    private RiRecord siRecord;

    public RiRecord getSiRecord() {
        return siRecord;
    }

    public void setSiRecord(RiRecord siRecord) {
        this.siRecord = siRecord;
    }

}
