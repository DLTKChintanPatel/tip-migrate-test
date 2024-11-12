// LINT_TAG 64EE4F8E76EBDE2ABE5952569F1B9CCEBD61206223013A1B2E8C002FB0F0D8F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;
import java.util.Map;

/**
 *
 * @author Dhaivat
 */
public class FindPartNumberResponseDTO extends BaseDTO{
    private List<GItemMaster> gItemMasterList;
    Map<Long, List<GItemMaster>> resultMap;

    private long totalCount;

    public List<GItemMaster> getgItemMasterList() {
        return gItemMasterList;
    }

    public void setgItemMasterList(List<GItemMaster> gItemMasterList) {
        this.gItemMasterList = gItemMasterList;
    }

    public Map<Long, List<GItemMaster>> getResultMap() {
        return resultMap;
    }

    public void setResultMap(Map<Long, List<GItemMaster>> resultMap) {
        this.resultMap = resultMap;
    }

    public long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(long totalCount) {
        this.totalCount = totalCount;
    }

    @Override
    public String toString() {
        return "FindPartNumberResponseDTO{" + "gItemMasterList=" + gItemMasterList + '}';
    }
    
    
}
