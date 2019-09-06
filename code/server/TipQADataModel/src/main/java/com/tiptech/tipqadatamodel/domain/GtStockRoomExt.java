// LINT_TAG 6B4F584BDC452E1FA42D82C87A38AD4B98C28624700C625835DC08628A4D7DD9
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
