// LINT_TAG C781B865E1BA089FAB3A7133E3963168A8732D2ED75B6235CA9748A28E908F55
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

/**
 *
 * @author rs
 */
public class GtStockRoomExt extends DomainBase {
    private String stockRoom;
    private String revisedBy;
    private Date dateRevised;
    private String businessUnit;

    public GtStockRoomExt() {
    }

    public GtStockRoomExt(String stockRoom, String revisedBy, Date dateRevised, String businessUnit) {
        this.stockRoom = stockRoom;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.businessUnit = businessUnit;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
