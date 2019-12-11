// LINT_TAG 234F640073DE71126E7984B561051D30C8FF6E68A86CC4E3221C551EF758B6D7
/*
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.Date;

/**
 *
 * @author Paul
 */
public class GAutoLevelExt {

    private long GAutoLevelPk;
    private String revisedBy;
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
