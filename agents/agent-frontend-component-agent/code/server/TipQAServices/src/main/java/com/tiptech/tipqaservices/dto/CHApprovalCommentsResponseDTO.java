// LINT_TAG 68508F6C36D3B44D7B817FC5B84F4AC31DF9C306B00F5D1C7B29C3FAA81C5F12
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class CHApprovalCommentsResponseDTO extends BaseDTO{
    
    private ChIdentification chRecord;

    public ChIdentification getChRecord() {
        return chRecord;
    }

    public void setChRecord(ChIdentification chRecord) {
        this.chRecord = chRecord;
    }

}
