// LINT_TAG 33CD725F9393EF066557BBB36B57A1A153744F525CAD90100B9AB524CADE10AA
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
public class GetRiPartGrpToCommonCritListRequestDTO extends BaseRequestDTO{
    private String partGroup;

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }
}
