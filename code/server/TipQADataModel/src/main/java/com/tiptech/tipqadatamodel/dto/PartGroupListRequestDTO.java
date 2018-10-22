// LINT_TAG 8D90A2C915BC8CC29F7DDA2D683417260E70295F025169866595BFC8B5F0973C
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
}
