// LINT_TAG 49C16D270D5678A13F7FA6924A09EF7BFD14AFAC4B784353BF3D80BF49734BBC
 // LINT_TAG E5ADBF232BAB92358EBFBC9EA04807FE6630FA36D06DB7EB5AA01A3F3C83B14A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.interfaces.GtMasterIF;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Paul
 */
public class GtMasterDTO extends GtMaster implements GtMasterIF {

    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date pmDueDate;
    private List<CustomDataDTO> additionalFields;
    private String primaryLocationContact;
    private String secondaryLocationContact;
    private String alternateLocationContact;
    private String gtPrimaryLocationContact;
    private String gtSecondaryLocationContact;

    public GtMasterDTO() {
    }

    public String getGtPrimaryLocationContact() {
        return gtPrimaryLocationContact;
    }

    public void setGtPrimaryLocationContact(String gtPrimaryLocationContact) {
        this.gtPrimaryLocationContact = gtPrimaryLocationContact;
    }

    public String getGtSecondaryLocationContact() {
        return gtSecondaryLocationContact;
    }

    public void setGtSecondaryLocationContact(String gtSecondaryLocationContact) {
        this.gtSecondaryLocationContact = gtSecondaryLocationContact;
    }

    public String getPrimaryLocationContact() {
        return primaryLocationContact;
    }

    public void setPrimaryLocationContact(String primaryLocationContact) {
        this.primaryLocationContact = primaryLocationContact;
    }

    public String getSecondaryLocationContact() {
        return secondaryLocationContact;
    }

    public void setSecondaryLocationContact(String secondaryLocationContact) {
        this.secondaryLocationContact = secondaryLocationContact;
    }

    public String getAlternateLocationContact() {
        return alternateLocationContact;
    }

    public void setAlternateLocationContact(String alternateLocationContact) {
        this.alternateLocationContact = alternateLocationContact;
    }

    public Date getPmDueDate() {
        return pmDueDate;
    }

    public void setPmDueDate(Date pmDueDate) {
        this.pmDueDate = pmDueDate;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

}
