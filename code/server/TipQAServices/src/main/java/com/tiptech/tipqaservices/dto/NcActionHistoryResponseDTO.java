// LINT_TAG D119AFCCDB8AB336061BFF063E3A0028FAF93C1178E1759F13C920F9A1802C4B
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
public class NcActionHistoryResponseDTO extends BaseDTO{
    List<NcAging> ncActionHistoryList;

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
    

}
