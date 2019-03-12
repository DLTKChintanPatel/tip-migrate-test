// LINT_TAG 989E86237BBD65F2C721A6FED1BF1679F84D596A3D345937033981FC97E51EAA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class ReassignChResponseDTO extends BaseDTO{
    
    private ChIdentification chRecord;

    public ChIdentification getChRecord() {
        return chRecord;
    }

    public void setChRecord(ChIdentification chRecord) {
        this.chRecord = chRecord;
    }

}
