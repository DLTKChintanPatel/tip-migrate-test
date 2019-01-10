// LINT_TAG 3E654A90D7288D06751BA893806FEE1F5AB85BABFF5705AF0D7F874B5A4A4A22
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class RiPartGrpToCritSaveOrUpdateRequestDTO extends BaseRequestDTO{
    private List<RiPgrpToComCritDTO> partGrpToCommCritList;
    private String partGroup;

    public List<RiPgrpToComCritDTO> getPartGrpToCommCritList() {
        return partGrpToCommCritList;
    }

    public void setPartGrpToCommCritList(List<RiPgrpToComCritDTO> partGrpToCommCritList) {
        this.partGrpToCommCritList = partGrpToCommCritList;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }
}
