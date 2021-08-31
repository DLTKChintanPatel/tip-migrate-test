// LINT_TAG 6C38D4CEFDD3B6C9C5408B52B0BDA74ED21FC7DF0EFB9090596CB573025BE99C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CmChangeClassification;

import java.util.List;

public class ChangeClassificationListResponseDTO extends BaseDTO{
    private List<CmChangeClassification> changeClassificationRecordList;
    
    public List<CmChangeClassification> getChangeClassificationRecordList() {
        return changeClassificationRecordList;
    }

    public void setChangeClassificationRecordList(List<CmChangeClassification> changeClassificationRecordList) {
        this.changeClassificationRecordList = changeClassificationRecordList;
    }
}
