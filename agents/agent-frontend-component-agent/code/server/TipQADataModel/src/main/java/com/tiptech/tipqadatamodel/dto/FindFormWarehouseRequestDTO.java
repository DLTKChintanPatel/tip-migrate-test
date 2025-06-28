/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class FindFormWarehouseRequestDTO extends BaseRequestDTO{
    
    private String warehouse;
    private String location;
    private String country;
    private String reqBaanAutomation;
    private String autoCompleteReceiver;

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getCountry() {
        return country;
    }

    public void setCountry(String country) {
        this.country = country;
    }

    public String getReqBaanAutomation() {
        return reqBaanAutomation;
    }

    public void setReqBaanAutomation(String reqBaanAutomation) {
        this.reqBaanAutomation = reqBaanAutomation;
    }

    public String getAutoCompleteReceiver() {
        return autoCompleteReceiver;
    }

    public void setAutoCompleteReceiver(String autoCompleteReceiver) {
        this.autoCompleteReceiver = autoCompleteReceiver;
    }

}
