/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 * author: mwi
 */

public class PurchasingDetailMassUpdateResponseDTO extends BaseDTO {
    private String preventedRecordsMessage;
    List<PurchasingDetailListResponseDTO> purchasingDetailList;

    public String getPreventedRecordsMessage() {
        return preventedRecordsMessage;
    }

    public void setPreventedRecordsMessage(String preventedRecordsMessage) {
        this.preventedRecordsMessage = preventedRecordsMessage;
    }

    public List<PurchasingDetailListResponseDTO> getPurchasingDetailList() {
        return purchasingDetailList;
    }

    public void setPurchasingDetailList(List<PurchasingDetailListResponseDTO> purchasingDetailList) {
        this.purchasingDetailList = purchasingDetailList;
    }
               
}