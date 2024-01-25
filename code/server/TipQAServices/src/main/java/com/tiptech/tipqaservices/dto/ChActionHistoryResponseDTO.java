// LINT_TAG A416D0DA2D8AD9ED40C737607652B5F4DA83168109A4DAD9CAF51D2FAABCDFC4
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
