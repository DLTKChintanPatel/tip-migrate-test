// LINT_TAG 6ED1A05AA8331CC6334A9CF3E26AB4F9309094E44B5310BA453D2C1C379A05B3

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GtIntervalResult;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class GtIntervalResultResponseListDTO extends BaseDTO{
    @JsonProperty("gtIntervalResultList")
    private List<GtIntervalResult> gtIntervalResultList;
    
    public List<GtIntervalResult> getIntervalResultList(){
        return gtIntervalResultList;
    } 
    
    public void setIntervalResultList(List<GtIntervalResult> gtIntervalResultList){
        this.gtIntervalResultList = gtIntervalResultList;
    }
}
