// LINT_TAG 5EC897597B36E46C0367ED0DBB2EAEB248B4068EE5B60A9DB3DA5E62C0813C87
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
    private Date revisionDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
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
