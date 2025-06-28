// LINT_TAG 9B9FF4CC5D94AA4A6D511E5BEA34F6177C7D1617B1FADFCF82AEADF880D3267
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
