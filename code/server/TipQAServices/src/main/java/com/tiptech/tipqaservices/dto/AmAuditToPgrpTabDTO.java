// LINT_TAG 9D28B4E0C35FB5BECA3A9355EFD0AD18C37040654F89CBDA2991747356B641EC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class AmAuditToPgrpTabDTO {
    
     private long amAuditToPgrpPk;
     private long amsn;
     private String partGroup;
     private String businessUnit;
     private String whoModified;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date dateModified;
     private String origBusinessUnit;
     private String description; 

    public long getAmsn() {
        return amsn;
    }

    public void setAmsn(long amsn) {
        this.amsn = amsn;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public long getAmAuditToPgrpPk() {
        return amAuditToPgrpPk;
    }

    public void setAmAuditToPgrpPk(long amAuditToPgrpPk) {
        this.amAuditToPgrpPk = amAuditToPgrpPk;
    }

}
