// LINT_TAG C617F395AA278C9D154471BECE5DFC04EA768D4FBA9DDC1C5F5A9667D79B5D10
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class GtCommonTransactionInDataDTO {
    private String stockRoom;
    private String gtype;
    private String location;
    private Date calDueDate;

    public GtCommonTransactionInDataDTO() {
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }
    
}
