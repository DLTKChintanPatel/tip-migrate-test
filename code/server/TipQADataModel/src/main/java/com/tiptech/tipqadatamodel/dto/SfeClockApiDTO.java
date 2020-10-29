package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeClock;

import java.math.BigDecimal;
import java.util.Date;

public class SfeClockApiDTO extends SfeClock {

    private String personnelId;
    private String operationMethod;

    public SfeClockApiDTO () {
    }

    public SfeClockApiDTO(Object[] element) {
        super(element);
        this.personnelId = (String) element[16];
        this.operationMethod = (String) element[17];
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public String getOperationMethod() {
        return operationMethod;
    }

    public void setOperationMethod(String operationMethod) {
        this.operationMethod = operationMethod;
    }
}
