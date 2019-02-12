// LINT_TAG 728A26CBD2E05D6293D6CC132412B21F35D877D54B9AE0AE5374563F264B9DC1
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
