// LINT_TAG 27B3A110D6C08DD710A690DF1E8B64D3EE8726CBDD19C8FAD97E1E1EF8FC9E65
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
        this.personnelId = (String) element[17];
        this.operationMethod = (String) element[18];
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
