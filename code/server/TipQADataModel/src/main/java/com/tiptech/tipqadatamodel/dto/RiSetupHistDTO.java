// LINT_TAG 39CB62075BD052E37D5EF037F68621AE0F28D3C7998208A9092A322066D09C18
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author Paul
 */
public class RiSetupHistDTO {

    private long risetupSn;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date revisionDate;
    private String revisedBy;

    public RiSetupHistDTO() {
    }

    public long getRisetupSn() {
        return risetupSn;
    }

    public void setRisetupSn(long risetupSn) {
        this.risetupSn = risetupSn;
    }

    public Date getRevisionDate() {
        return revisionDate;
    }

    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

}
