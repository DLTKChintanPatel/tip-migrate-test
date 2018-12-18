// LINT_TAG 410270455D3BD680985A35381EAC40566F6B7DF86B298F0A81E7CEC2F484720E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChAging;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class ChActionHistoryResponseDTO extends BaseDTO{
    
    List<ChAging> chActionHistoryList;

    public List<ChAging> getChActionHistoryList() {
        return chActionHistoryList;
    }

    public void setChActionHistoryList(List<ChAging> chActionHistoryList) {
        this.chActionHistoryList = chActionHistoryList;
    }
    
}
