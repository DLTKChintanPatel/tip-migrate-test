//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.List;

public class OperationCustomPopupDTO {
    private List<BigDecimal> decimalFields;
    private List<String> stringFields;

    public List<BigDecimal> getDecimalFields() {
        return decimalFields;
    }

    public void setDecimalFields(List<BigDecimal> decimalFields) {
        this.decimalFields = decimalFields;
    }

    public List<String> getStringFields() {
        return stringFields;
    }

    public void setStringFields(List<String> stringFields) {
        this.stringFields = stringFields;
    }
}
