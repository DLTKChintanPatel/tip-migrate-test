// LINT_TAG 736864C9404E79E7B3BB29F1042596EBCDAA7BEF5A73049418F9F1EF0E95F9CA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author mob
 */
public class GInterfaceProfileBu extends DomainBase {

    private GInterfaceProfileBuId gInterfaceProfileBuId;
    private String profileName;
    private String businessUnit;
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;

    public GInterfaceProfileBu() {
        this.gInterfaceProfileBuId = new GInterfaceProfileBuId();
    }

    public String getProfileName() {
        return profileName;
    }

    public void setProfileName(String profileName) {
        this.profileName = profileName;
        this.gInterfaceProfileBuId.setProfileName(profileName);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.gInterfaceProfileBuId.setBusinessUnit(businessUnit);
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public GInterfaceProfileBuId getgInterfaceProfileBuId() {
        return gInterfaceProfileBuId;
    }

    public void setgInterfaceProfileBuId(GInterfaceProfileBuId gInterfaceProfileBuId) {
        this.gInterfaceProfileBuId = gInterfaceProfileBuId;
        this.profileName = this.gInterfaceProfileBuId.getProfileName();
        this.businessUnit = this.gInterfaceProfileBuId.getBusinessUnit();
    }
}
