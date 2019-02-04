// LINT_TAG 7D34F5410F56B838D499FC3A4CFDF9D24CF88560F4DB46DEBD32D64516390252
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class MenuGtAccessDTO {

    private String securityGroup;
    private String businessUnit;
    private String stockRoom;
    private String gtype;
    private Long acGtsn;
    private String stockRoomDesc;
    private String gtypeDesc;

    public MenuGtAccessDTO() {
    }

    public MenuGtAccessDTO(String securityGroup, String businessUnit,
            String stockRoom, String gtype, Long acGtsn, String stockRoomDesc,
            String gtypeDesc) {
        this.securityGroup = securityGroup;
        this.businessUnit = businessUnit;
        this.stockRoom = stockRoom;
        this.gtype = gtype;
        this.acGtsn = acGtsn;
        this.stockRoomDesc = stockRoomDesc;
        this.gtypeDesc = gtypeDesc;
    }

    public String getSecurityGroup() {
        return this.securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getStockRoom() {
        return this.stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getGtype() {
        return this.gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public Long getAcGtsn() {
        return this.acGtsn;
    }

    public void setAcGtsn(Long acGtsn) {
        this.acGtsn = acGtsn;
    }

    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getGtypeDesc() {
        return this.gtypeDesc;
    }

    public void setGtypeDesc(String gtypeDesc) {
        this.gtypeDesc = gtypeDesc;
    }

    public String getStockRoomDesc() {
        return this.stockRoomDesc;
    }

    public void setStockRoomDesc(String stockRoomDesc) {
        this.stockRoomDesc = stockRoomDesc;
    }
}
