// LINT_TAG 22D8B863808985F078F49B7DB683936D9990EAF712A1E2DB78038175D5AAC2ED

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtIntervalResult;
import java.math.BigDecimal;

public class SaveGtIntervalResultRequestDTO {
    private GtIntervalResult gtIntervalResult;
    private BigDecimal currentInterval;
    private long gtPreventMaintenancePk;
    private boolean fromPreventiveMaintenance;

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

    public boolean isFromPreventiveMaintenance() {
        return fromPreventiveMaintenance;
    }

    public void setFromPreventiveMaintenance(boolean fromPreventiveMaintenance) {
        this.fromPreventiveMaintenance = fromPreventiveMaintenance;
    }
}
