// LINT_TAG 17CE17C0B6CA6347F1954493F1C06EFF55F2DB80E4EDE8BC4D2D2BEC06DE3C20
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
