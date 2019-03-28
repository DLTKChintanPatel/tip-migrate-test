// LINT_TAG 779F2F87CC0A5CC8DB2485C55579D4B54DCC3B76EB470E7C3F682E431512A669

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtIntervalResult;
import java.math.BigDecimal;

public class SaveGtIntervalResultRequestDTO {
    private GtIntervalResult gtIntervalResult;
    private BigDecimal currentInterval;
    
    public GtIntervalResult getGtIntervalResult(){
        return gtIntervalResult;
    }
    
    public void setGtIntervalResult(GtIntervalResult gtIntervalResult){
        this.gtIntervalResult = gtIntervalResult;
    }
    
    public BigDecimal getCurrentInterval(){
        return currentInterval;
    }
    
    public void setCurrentInterval(BigDecimal currentInterval){
        this.currentInterval = currentInterval;
    }
}
