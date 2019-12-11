// LINT_TAG DDB4616ED95361CA6AB0DF0BC8A293FC60F42F93B52CF2805331B4AB7780A4B5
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
