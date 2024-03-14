// LINT_TAG D36219D75945AC78DE53995FFD48D873C1E7832BECCFEB17B0911D4A90C1A5D7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcAging;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author aef
 */
public class NcActionHistoryResponseDTO extends BaseDTO {
    List<NcAging> ncActionHistoryList;
    private NcAging ncAging;

    public List<NcAging> getNcActionHistoryList() {
        return ncActionHistoryList;
    }

    public void setNcActionHistoryList(List<NcAging> ncActionHistoryList) {
        this.ncActionHistoryList = ncActionHistoryList;
    }

    @Override
    public String toString() {
        return "NcActionHistoryResponseDTO{" + "ncActionHistoryList=" + ncActionHistoryList + '}';
    }

    public NcAging getNcAging() {
        return ncAging;
    }

    public void setNcAging(NcAging ncAging) {
        this.ncAging = ncAging;
    }
}
