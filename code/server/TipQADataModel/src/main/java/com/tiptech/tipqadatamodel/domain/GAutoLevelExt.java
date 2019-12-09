// LINT_TAG 783E85446B36F2A0E5EFF6396B46401AFA312CBD3EB1DEB646F9946F84AC1425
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
