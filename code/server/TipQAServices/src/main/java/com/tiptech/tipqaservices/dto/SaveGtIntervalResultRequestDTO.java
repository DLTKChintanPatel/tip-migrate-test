// LINT_TAG 7E497C5DFF8742AB623301C8F3156612805DC2F32E35253674A960D511B9487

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
