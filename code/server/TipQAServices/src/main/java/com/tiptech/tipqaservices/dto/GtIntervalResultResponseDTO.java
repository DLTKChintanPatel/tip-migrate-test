// LINT_TAG 4910537713D66F05805F04EE9A1362FFD43AFD7B7FD584BC28A89764ADA827AE

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtIntervalResult;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class GtIntervalResultResponseDTO extends BaseDTO{
    private GtIntervalResult gtIntervalResult;
    
    public GtIntervalResult getIntervalResult(){
        return gtIntervalResult;
    } 
    
    public void setIntervalResult(GtIntervalResult gtIntervalResult){
        this.gtIntervalResult = gtIntervalResult;
    }
}
