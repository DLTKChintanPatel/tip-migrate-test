// LINT_TAG 3726897C4D1935E1A7AD6B3C9EC030863C93F07197DF2BDE7F200F37D1FEC5D1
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
