// LINT_TAG 9E8F4FC7AF9235C5F0BE888D0A858E97DF9FF036D28C863D55330DEE737FB3CD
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
 * @author Dhaivat
 */
public class RiSpecCritUsageResponseListDTO extends BaseDTO{
    private List<RiSpecCritUsageResponse> specCritUsageList;

    public List<RiSpecCritUsageResponse> getSpecCritUsageList() {
        return specCritUsageList;
    }

    public void setSpecCritUsageList(List<RiSpecCritUsageResponse> specCritUsageList) {
        this.specCritUsageList = specCritUsageList;
    }
    
}
