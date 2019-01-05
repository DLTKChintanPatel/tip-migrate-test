// LINT_TAG FAC37563BC71C6BE0FC32A9EC98179B7C9DA95F3CF6A9984D179EB54F15B890F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiCriteria;

/**
 *
 * @author rs
 */
public class RiUpdateDefaultCritRequestDTO extends BaseRequestDTO{
    private RiCriteria critRecord;
    private String parentBu;

    public RiCriteria getCritRecord() {
        return critRecord;
    }

    public void setCritRecord(RiCriteria critRecord) {
        this.critRecord = critRecord;
    }

    public String getParentBu() {
        return parentBu;
    }

    public void setParentBu(String parentBu) {
        this.parentBu = parentBu;
    }
}
