/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

public class GItemMasterPartInfoResponseDTO extends BaseDTO{
        private String partNumberDescription;
        private String commodityCode;

    public String getPartNumberDescription() {
        return partNumberDescription;
    }

    public void setPartNumberDescription(String partNumberDescription) {
        this.partNumberDescription = partNumberDescription;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }
             
}
