// LINT_TAG BFD176688523B2CCC03F76950466E55FEA05E985EB079AFF66E4344704E2C2CD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import java.util.List;

/**
 *
 * @author rs
 */
public class GtAssetInventoryUpdateRequestDTO extends BaseRequestDTO {
    private List<assetInventoryDTO> inventoryList;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date invDate;
    private String invRefDoc;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date invRefDocDate;
    private String toolOptions;

    public String getToolOptions() {
        return toolOptions;
    }

    public void setToolOptions(String toolOptions) {
        this.toolOptions = toolOptions;
    }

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
