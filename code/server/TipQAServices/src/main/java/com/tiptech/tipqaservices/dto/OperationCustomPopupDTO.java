//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.dto;

import java.math.BigDecimal;
import java.util.List;

public class OperationCustomPopupDTO {
    private List<BigDecimal> decimalFields;
    private List<String> decimalFieldsEnableStatus;
    private List<String> stringFields;
    private List<String> stringFieldsEnableStatus;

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

    public List<String> getDecimalFieldsEnableStatus(){
        return decimalFieldsEnableStatus;
    }

    public void setDecimalFieldsEnableStatus(List<String> decimalFieldsEnableStatus){
        this.decimalFieldsEnableStatus = decimalFieldsEnableStatus;
    }

    public List<String> getStringFieldsEnableStatus(){
        return stringFieldsEnableStatus;
    }

    public void setStringFieldsEnableStatus(List<String> stringFieldsEnableStatus){
        this.stringFieldsEnableStatus = stringFieldsEnableStatus;
    }
    
}
