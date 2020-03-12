// LINT_TAG 1618DC061ABDB0653E3844ED5F28BC76CB3EB8CCD9B9923BD6D3ED1221A84A1D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.TcmInventoryRequalification;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import lombok.Getter;
import lombok.Setter;

/**
 *
 * @author rafiul
 */
@Getter
@Setter
public class TcmRequalificationRequestDTO extends BaseRequestDTO {
    private TcmInventoryRequalification requalificationRecord;
    private String commentText;
    private boolean commentUpdated;
    private Boolean checkUncured;
    private Boolean updateUncured;
    
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date newShelfLifeWipExpirationDate;
    
    public Date getNewShelfLifeWipExpirationDate() {
        return newShelfLifeWipExpirationDate;
    }

    public void setNewShelfLifeWipExpirationDate(Date newShelfLifeWipExpirationDate) {
        this.newShelfLifeWipExpirationDate = newShelfLifeWipExpirationDate;
    }

    public TcmInventoryRequalification getRequalificationRecord() {
        return requalificationRecord;
    }

    public void setRequalificationRecord(TcmInventoryRequalification requalificationRecord) {
        this.requalificationRecord = requalificationRecord;
    }

    public Boolean getCheckUncured() {
        return checkUncured;
    }

    public void setCheckUncured(Boolean checkUncured) {
        this.checkUncured = checkUncured;
    }

    public Boolean getUpdateUncured() {
        return updateUncured;
    }

    public void setUpdateUncured(Boolean updateUncured) {
        this.updateUncured = updateUncured;
    }
}
