// LINT_TAG CB1AA00422D752B6AF0A6AA6B4AE55BCC47ABF2B45DB9F0DCA7D1BBD44736C43

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtIntervalResult;
import java.math.BigDecimal;

public class SaveGtIntervalResultRequestDTO {
    private GtIntervalResult gtIntervalResult;
    private BigDecimal currentInterval;
    private long gtPreventMaintenancePk;
    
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

    public long getGtPreventMaintenancePk() {
        return gtPreventMaintenancePk;
    }

    public void setGtPreventMaintenancePk(long gtPreventMaintenancePk) {
        this.gtPreventMaintenancePk = gtPreventMaintenancePk;
    }
}
