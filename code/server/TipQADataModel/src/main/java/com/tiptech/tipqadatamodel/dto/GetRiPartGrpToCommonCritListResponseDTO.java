// LINT_TAG 1A237B9775C5F0449663E5DE330F3335FA558D523CF7F50A51D46F7C40075C96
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
