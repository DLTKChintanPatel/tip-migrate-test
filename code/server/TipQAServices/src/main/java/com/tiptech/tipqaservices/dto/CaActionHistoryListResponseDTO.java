// LINT_TAG 94B0213E84F2F73622A2815DDB16CCEE9285B6B27C3E949FB1BED50A9B7B45DB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaAging;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaActionHistoryListResponseDTO extends BaseDTO{
    List<CaAging> caActionHistoryList;

    public List<CaAging> getCaActionHistoryList() {
        return caActionHistoryList;
    }

    public void setCaActionHistoryList(List<CaAging> caActionHistoryList) {
        this.caActionHistoryList = caActionHistoryList;
    }

    @Override
    public String toString() {
        return "CaActionHistoryListResponseDTO{" + "caActionHistoryList=" + caActionHistoryList + '}';
    }
    
}
