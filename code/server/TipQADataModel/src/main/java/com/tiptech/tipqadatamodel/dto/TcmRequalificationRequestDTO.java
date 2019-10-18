// LINT_TAG FFF7E0E0B0502A4DE3CC33FF5D046E7BA381C074433BD71966CC974168846FA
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
    
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date newShelfLifeWipExpirationDate;
    
    public Date getNewShelfLifeWipExpirationDate() {
        return newShelfLifeWipExpirationDate;
    }

    public void setNewShelfLifeWipExpirationDate(Date newShelfLifeWipExpirationDate) {
        this.newShelfLifeWipExpirationDate = newShelfLifeWipExpirationDate;
    }
}
