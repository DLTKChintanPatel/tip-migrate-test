// LINT_TAG 16DCE22AFEC0AA6E3FC7978ECE46D3B839CEEEA1684DCA91DFCE88B234153CC8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCaCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class CorrectiveActionCodeListResponseDTO extends BaseDTO{
    private List<GCaCode> correctiveRecordList;

    public List<GCaCode> getCorrectiveRecordList() {
        return correctiveRecordList;
    }

    public void setCorrectiveRecordList(List<GCaCode> correctiveRecordList) {
        this.correctiveRecordList = correctiveRecordList;
    }
    
}
