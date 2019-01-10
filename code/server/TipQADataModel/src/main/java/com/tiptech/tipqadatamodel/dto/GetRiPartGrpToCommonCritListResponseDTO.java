// LINT_TAG 4A57149754EB7C1DBAF8E698C3DF7709718D4248B4620A23BAFB5A8DAA593779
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
public class GetRiPartGrpToCommonCritListResponseDTO extends BaseDTO{
    private List<RiPgrpToComCritDTO> partGrpToCommCritList;

    public List<RiPgrpToComCritDTO> getPartGrpToCommCritList() {
        return partGrpToCommCritList;
    }

    public void setPartGrpToCommCritList(List<RiPgrpToComCritDTO> partGrpToCommCritList) {
        this.partGrpToCommCritList = partGrpToCommCritList;
    }
}
