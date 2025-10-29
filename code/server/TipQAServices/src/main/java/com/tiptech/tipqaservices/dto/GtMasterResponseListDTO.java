// LINT_TAG C8712AAC8DAD801A02ADABC1702014979086C57B85106E1EBDFF86D1317C069A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class GtMasterResponseListDTO extends BaseDTO{
    private List<GtMasterResponseDTO> gtMasterResponseList;
    private long totalCount;
    
    public GtMasterResponseListDTO() {
    }

    /**
     * @return the gtMasterResponseList
     */
    public List<GtMasterResponseDTO> getGtMasterResponseList() {
        return gtMasterResponseList;
    }

    /**
     * @param gtMasterResponseList the gtMasterResponseList to set
     */
    public void setGtMasterResponseList(List<GtMasterResponseDTO> gtMasterResponseList) {
        this.gtMasterResponseList = gtMasterResponseList;
    }

    public long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(long totalCount) {
        this.totalCount = totalCount;
    }
}
