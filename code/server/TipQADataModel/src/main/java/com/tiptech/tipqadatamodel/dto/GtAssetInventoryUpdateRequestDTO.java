// LINT_TAG 7392A0B232246D21490FB4D0B56FCD018DB17E313E995E3014E6536BA2DAD7E9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import java.util.List;

/**
 *
 * @author rs
 */
public class GtAssetInventoryUpdateRequestDTO extends BaseRequestDTO {
    private List<assetInventoryDTO> inventoryList;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date invDate;
    private String invRefDoc;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date invRefDocDate;

    public String getInvRefDoc() {
        return invRefDoc;
    }

    public void setInvRefDoc(String invRefDoc) {
        this.invRefDoc = invRefDoc;
    }

    public Date getInvRefDocDate() {
        return invRefDocDate;
    }

    public void setInvRefDocDate(Date invRefDocDate) {
        this.invRefDocDate = invRefDocDate;
    }

    public Date getInvDate() {
        return invDate;
    }

    public void setInvDate(Date invDate) {
        this.invDate = invDate;
    }
    public List<assetInventoryDTO> getInventoryList() {
        return inventoryList;
    }

    public void setInventoryList(List<assetInventoryDTO> inventoryList) {
        this.inventoryList = inventoryList;
    }
}
