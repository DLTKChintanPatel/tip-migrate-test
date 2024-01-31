// LINT_TAG DF89FCEEF969F4089B961FFE019C3BB0496499A524A995A89428DFF873ACB6B
package com.tiptech.tipqadatamodel.dto;

public class StockRoomValidationRequestDTO extends BaseRequestDTO {
    private String toolNum;
    private String stockRoomLocation;

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getStockRoomLocation() {
        return stockRoomLocation;
    }

    public void setStockRoomLocation(String stockRoomLocation) {
        this.stockRoomLocation = stockRoomLocation;
    }
}
