//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.dto;

import java.util.List;

public class TraceableConfigurationListRequestDTO extends BaseDTO{
    
    private String businessUnit;
    private String masterBusinessUnit;
    private String orderNum;
    private List<String> serialsList;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getOrderNum() {
        return orderNum;
    }

    public void setOrderNum(String orderNum) {
        this.orderNum = orderNum;
    }

    public List<String> getSerialsList() {
        return serialsList;
    }

    public void setSerialsList(List<String> serialsList) {
        this.serialsList = serialsList;
    }
}
