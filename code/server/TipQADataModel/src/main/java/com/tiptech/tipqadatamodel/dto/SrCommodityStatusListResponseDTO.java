/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author jmc
 */
public class SrCommodityStatusListResponseDTO {
 
    private List<SrCommodityStatusResponseDTO> commodityStatusResponseDTO;
    private String businessUnit;
    private String message;

    public SrCommodityStatusListResponseDTO() {
    }

    public List<SrCommodityStatusResponseDTO> getCommodityStatusResponseDTO() {
        return commodityStatusResponseDTO;
    }

    public void setCommodityStatusResponseDTO(List<SrCommodityStatusResponseDTO> commodityStatusResponseDTO) {
        this.commodityStatusResponseDTO = commodityStatusResponseDTO;
    }
 
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    
    
}
