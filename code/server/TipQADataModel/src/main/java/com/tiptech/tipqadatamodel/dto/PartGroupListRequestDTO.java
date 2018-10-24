// LINT_TAG 9A6A995305D29E66167F52A12E9280EB9429D34D86500CC14253140825E77963
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class PartGroupListRequestDTO extends BaseRequestDTO{
    private String partGroup;
    private String partGroupDesc;
    private String RStatus;
    private String clauseCode;

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getPartGroupDesc() {
        return partGroupDesc;
    }

    public void setPartGroupDesc(String partGroupDesc) {
        this.partGroupDesc = partGroupDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }
}
