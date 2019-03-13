// LINT_TAG 5C4DDFEF49CF9A105197718536E4F82F4217FB7D3E668ED745D19902C8013560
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
