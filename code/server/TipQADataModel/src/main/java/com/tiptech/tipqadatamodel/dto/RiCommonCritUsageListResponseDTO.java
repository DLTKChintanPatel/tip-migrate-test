// LINT_TAG E7B792585084ABF76D40EB9845871FC2776692A03E6D4FA1CC781F0401D22C62
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiCommonCritUsageListResponseDTO extends BaseDTO{
    private List<RiCommonCritUsageResponse> commonCritUsageList;

    public List<RiCommonCritUsageResponse> getCommonCritUsageList() {
        return commonCritUsageList;
    }

    public void setCommonCritUsageList(List<RiCommonCritUsageResponse> commonCritUsageList) {
        this.commonCritUsageList = commonCritUsageList;
    }
    
    
}
