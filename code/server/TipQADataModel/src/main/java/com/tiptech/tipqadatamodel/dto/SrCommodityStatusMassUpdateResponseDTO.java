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
public class SrCommodityStatusMassUpdateResponseDTO {
    
    private String message;
    private List<SrCommodityStatusSaveResponseDTO> srCommodityStatusSaveResponseDTOList;

    public SrCommodityStatusMassUpdateResponseDTO() {
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public List<SrCommodityStatusSaveResponseDTO> getPartStatusSaveResponseDTOList() {
        return srCommodityStatusSaveResponseDTOList;
    }

    public void setPartStatusSaveResponseDTOList(List<SrCommodityStatusSaveResponseDTO> srCommodityStatusSaveResponseDTOList) {
        this.srCommodityStatusSaveResponseDTOList = srCommodityStatusSaveResponseDTOList;
    }
    
    
}
