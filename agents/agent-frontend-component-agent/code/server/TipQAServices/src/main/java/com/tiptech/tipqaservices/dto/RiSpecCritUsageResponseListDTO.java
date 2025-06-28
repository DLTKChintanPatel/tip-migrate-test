// LINT_TAG E96F1D13041DEC79FC0294FEC40679429E9A7827A4A7753CEC54F06E3E4E485E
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
