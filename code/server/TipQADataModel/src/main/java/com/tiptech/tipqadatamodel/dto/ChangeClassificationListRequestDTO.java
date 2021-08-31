// LINT_TAG DADB9F54D61B6B71F3B4DAD5229B936B4D56C2EEEC3931AA09941C9B3DFF97B7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class ChangeClassificationListRequestDTO extends BaseRequestDTO{
    private String changeClassification;
    private String changeClassificationDesc;

    public String getChangeClassification() {
        return changeClassification;
    }

    public void setChangeClassification(String changeClassification) {
        this.changeClassification = changeClassification;
    }

    public String getChangeClassificationDesc() {
        return changeClassificationDesc;
    }

    public void setChangeClassificationDesc(String changeClassificationDesc) {
        this.changeClassificationDesc = changeClassificationDesc;
    }
}
