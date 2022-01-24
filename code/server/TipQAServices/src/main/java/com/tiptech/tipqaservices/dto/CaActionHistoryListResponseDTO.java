// LINT_TAG EB13BE4F3274F10029B24D5192C2B41D2CC6AC2D2E2F2FE9849C36763E9F38F2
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
    private CaAging caAging;

    public List<CaAging> getCaActionHistoryList() {
        return caActionHistoryList;
    }

    public void setCaActionHistoryList(List<CaAging> caActionHistoryList) {
        this.caActionHistoryList = caActionHistoryList;
    }

    public CaAging getCaAging() {
        return caAging;
    }

    public void setCaAging(CaAging caAging) {
        this.caAging = caAging;
    }

    @Override
    public String toString() {
        return "CaActionHistoryListResponseDTO{" + "caActionHistoryList=" + caActionHistoryList + '}';
    }
    
}
