// LINT_TAG CFA1A9EC86BE6B7538CC3F961E6DE708DD854D30BA51A3A7C6542AC47559216E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.StringHelper;


public class GUiRecordsToElements implements java.io.Serializable {
    
    private long GUiCustomRecordsPk;
    private long GUiElementsPk;
    private String isRequired;

    public GUiRecordsToElements() {
    }

    public GUiRecordsToElements(long GUiCustomRecordsPk, long GUiElementsPk, String isRequired) {
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
        this.GUiElementsPk = GUiElementsPk;
        this.isRequired = StringHelper.isNullorEmpty(isRequired) ? "F" : isRequired;
    }

    public long getGUiCustomRecordsPk() {
        return GUiCustomRecordsPk;
    }

    public void setGUiCustomRecordsPk(long GUiCustomRecordsPk) {
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
    }

    public long getGUiElementsPk() {
        return GUiElementsPk;
    }

    public void setGUiElementsPk(long GUiElementsPk) {
        this.GUiElementsPk = GUiElementsPk;
    }

    public String getIsRequired() {
        return isRequired;
    }

    public void setIsRequired(String isRequired) {
        this.isRequired = isRequired;
    }

}
