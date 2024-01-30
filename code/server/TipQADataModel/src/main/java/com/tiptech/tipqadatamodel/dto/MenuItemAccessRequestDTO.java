// LINT_TAG 7BB84E32AD70D988BA34A5369D8F1E96C69670EAAE316E8815CCDB53C7BC0E85
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class MenuItemAccessRequestDTO extends BaseRequestDTO {

    private String securityGroup;
    private String businessUnit;
    private String moduleType;

    //Only required for GT module setup
    private Long acGtsn;
    private String gtype;
    private String stockRoom;

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public Long getAcGtsn() {
        return acGtsn;
    }

    public void setAcGtsn(Long acGtsn) {
        this.acGtsn = acGtsn;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result;
        if (this.getBusinessUnit() == null || this.getModuleType() == null || this.getSecurityGroup() == null) {
            String message = "Query request expects a value for the following : \nReceived the values :\nConditions : ";
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
