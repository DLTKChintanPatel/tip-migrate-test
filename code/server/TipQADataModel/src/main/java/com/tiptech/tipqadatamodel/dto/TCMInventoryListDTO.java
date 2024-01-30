// LINT_TAG CDFCAF30F9F9A191BD1F30ED3707BD5315A9BDCF5FCD00045F83DA20F38FB457
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.TcmInventory;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

public class TCMInventoryListDTO extends BaseDTO{
    private List<TcmInventory> inventoryList;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date handlingLifeExpirationDate;

    public TCMInventoryListDTO() {
    }

    public TCMInventoryListDTO(List<TcmInventory> inventoryList) {
        this.inventoryList = inventoryList;
    }

    public List<TcmInventory> getInventoryList() {
        return inventoryList;
    }

    public void setInventoryList(List<TcmInventory> inventoryList) {
        this.inventoryList = inventoryList;
    }

    public Date getHandlingLifeExpirationDate() {
        return handlingLifeExpirationDate;
    }

    public void setHandlingLifeExpirationDate(Date handlingLifeExpirationDate) {
        this.handlingLifeExpirationDate = handlingLifeExpirationDate;
    }
}
