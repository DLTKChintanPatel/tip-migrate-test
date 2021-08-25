// LINT_TAG 52F00AA351E3EF0FD208163367535E561EBA8659F40948C572570D2C29794207
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeDisposition;

import java.util.List;

public class ChangeDispositionListResponseDTO extends BaseDTO{
    private List<CmChangeDisposition> changeDispositionRecordList;
    
    public List<CmChangeDisposition> getChangeDispositionRecordList() {
        return changeDispositionRecordList;
    }

    public void setChangeDispositionRecordList(List<CmChangeDisposition> changeDispositionRecordList) {
        this.changeDispositionRecordList = changeDispositionRecordList;
    }
}
