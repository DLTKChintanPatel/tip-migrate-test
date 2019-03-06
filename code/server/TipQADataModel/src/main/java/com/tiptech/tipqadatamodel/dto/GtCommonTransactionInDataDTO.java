// LINT_TAG A31421B1EC07EDA3193A0F8D44859388B6A34AD4E80F4688FC68E4BBCAF38D6A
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
