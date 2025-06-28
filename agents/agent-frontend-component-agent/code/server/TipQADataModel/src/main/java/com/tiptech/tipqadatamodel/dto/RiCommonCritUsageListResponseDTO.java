// LINT_TAG 354EB92CBB06C4C61EBB3EE51CA37099CC19720913296F5FFE947F42B14B27D1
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
