// LINT_TAG 5EDF28EF0EB2B4965E4B79FFAB3B60C8329E9CD5C73D6856C27604566CB4923E
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtLocation;

public class GtAssetToStockRoomDTO extends GtLocation {
    private long gtAssetToStockRoomRelPk;
    private String toolNum;

    public long getGtAssetToStockRoomRelPk() {
        return gtAssetToStockRoomRelPk;
    }

    public void setGtAssetToStockRoomRelPk(long gtAssetToStockRoomRelPk) {
        this.gtAssetToStockRoomRelPk = gtAssetToStockRoomRelPk;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
