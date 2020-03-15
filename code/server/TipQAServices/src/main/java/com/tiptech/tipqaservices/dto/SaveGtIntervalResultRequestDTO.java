// LINT_TAG 347016D61861426FEEF1BA7970A5665A0FBF67D11C4FA0ECBEE128A16F3F6CDB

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
