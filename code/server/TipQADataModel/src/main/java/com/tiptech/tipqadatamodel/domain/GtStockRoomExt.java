// LINT_TAG 1772FD833D5FB65C7CB77CE9786E3E1BF01E543FE307F455D000871B9ADB73EC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author rs
 */
@Entity
@Table(name = "GT_STOCK_ROOM_EXT")
public class GtStockRoomExt extends DomainBase {
    @EmbeddedId
    private  GtStockRoomExtId gtStockRoomExtId;
    @Transient
    private String stockRoom;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Transient
    private String businessUnit;

    public GtStockRoomExt() {
        this.gtStockRoomExtId = new GtStockRoomExtId();
    }

    public GtStockRoomExt(String stockRoom, String revisedBy, Date dateRevised, String businessUnit) {
        this.stockRoom = stockRoom;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.businessUnit = businessUnit;
        this.gtStockRoomExtId = new GtStockRoomExtId(stockRoom, businessUnit);
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
        this.gtStockRoomExtId.setStockRoom(stockRoom);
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
        this.gtStockRoomExtId.setBusinessUnit(businessUnit);
    }

    public GtStockRoomExtId getGtStockRoomExtId() {
        return gtStockRoomExtId;
    }

    public void setGtStockRoomExtId(GtStockRoomExtId gtStockRoomExtId) {
        this.gtStockRoomExtId = gtStockRoomExtId;
        this.businessUnit = gtStockRoomExtId.getBusinessUnit();
        this.stockRoom = gtStockRoomExtId.getStockRoom();
    }
}