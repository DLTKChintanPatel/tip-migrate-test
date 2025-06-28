// LINT_TAG 952147C9912B6B6F5001CB157063500334B19A62EDE232097A0607CEF024A6DE
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class GtReorderPointReportDTO extends BaseRequestDTO {
    private String gtype;
    private String stockRoom;
    private String itemNumber;
    private String location;
    private Long reorder;
    private Long reorderQty;
    private Long qtyOnHand;
    private String itemDesc;
    private String manufacturer;

    public GtReorderPointReportDTO() {

    }

    public GtReorderPointReportDTO(Object[] item) {
        int i = 0;
        this.itemNumber = (String) item[i++];
        this.stockRoom = (String) item[i++];
        this.gtype = (String) item[i++];
        this.location = (String) item[i++];
        this.setBusinessUnit((String) item[i++]);
        this.reorder = item[i] == null ? 0L : ((BigDecimal) item[i]).longValue();
        i++;
        this.qtyOnHand = item[i] == null ? 0L : ((BigDecimal) item[i]).longValue();
        i++;
        this.reorderQty = item[i] == null ? 0L : ((BigDecimal) item[i]).longValue();
        i++;
        this.manufacturer = (String) item[i++];
        this.itemDesc = (String) item[i];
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

    public String getItemNumber() {
        return itemNumber;
    }

    public void setItemNumber(String itemNumber) {
        this.itemNumber = itemNumber;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Long getReorder() {
        return reorder;
    }

    public void setReorder(Long reorder) {
        this.reorder = reorder;
    }

    public Long getReorderQty() {
        return reorderQty;
    }

    public void setReorderQty(Long reorderQty) {
        this.reorderQty = reorderQty;
    }

    public Long getQtyOnHand() {
        return qtyOnHand;
    }

    public void setQtyOnHand(Long qtyOnHand) {
        this.qtyOnHand = qtyOnHand;
    }

    public String getItemDesc() {
        return itemDesc;
    }

    public void setItemDesc(String itemDesc) {
        this.itemDesc = itemDesc;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }
}
