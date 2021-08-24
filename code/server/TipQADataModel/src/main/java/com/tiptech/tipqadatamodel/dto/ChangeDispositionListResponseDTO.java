// LINT_TAG 71C1F7EA8699AEC74A4B8AA048B8991CEB8FEBBE01BF5503A3F17751F756DE49
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeDisposition;

import java.util.List;

/**
 *
 * @author rs
 */
public class ChangeDispositionListResponseDTO extends BaseDTO{
    private List<CmChangeDisposition> changeDispositionRecordList;
    
    public List<CmChangeDisposition> getChangeDispositionRecordList() {
        return changeDispositionRecordList;
    }

    public void setChangeDispositionRecordList(List<CmChangeDisposition> changeDispositionRecordList) {
        this.changeDispositionRecordList = changeDispositionRecordList;
    }
}
