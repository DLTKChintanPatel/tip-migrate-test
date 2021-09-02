// LINT_TAG 76EBD349FEA197DEF575A999F84E9E9ACE3F96A5F217A4B65C15F90C04E41FBA
/*
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author Paul
 */
public class GAutoLevelExt {

    private long GAutoLevelPk;
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;

    // one-to-one
    @JsonIgnore
    private GAutoLevel gAutoLevel;

    public GAutoLevelExt() {
    }

    public long getGAutoLevelPk() {
        return GAutoLevelPk;
    }

    public void setGAutoLevelPk(long GAutoLevelPk) {
        this.GAutoLevelPk = GAutoLevelPk;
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

    public GAutoLevel getgAutoLevel() {
        return gAutoLevel;
    }

    public void setgAutoLevel(GAutoLevel gAutoLevel) {
        this.gAutoLevel = gAutoLevel;
    }
}
