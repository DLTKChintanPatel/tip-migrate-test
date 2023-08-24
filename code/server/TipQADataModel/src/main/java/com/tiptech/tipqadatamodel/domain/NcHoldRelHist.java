// LINT_TAG 65E9654C6AE028866D11B4113BD9DBDA64957D208C96D6E7F62DA3CAF54DDF17

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.io.Serializable;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class NcHoldRelHist  implements Serializable{
    private NcHoldRelHistId ncHoldRelHistId;
    
    private long ncsn;
    private long revision;
    private String businessUnit;
    private String isOnHold;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    
    public NcHoldRelHist() {
        this.ncHoldRelHistId = new NcHoldRelHistId();
    }
     
    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
        this.ncHoldRelHistId.setNcsn(ncsn);
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
        this.ncHoldRelHistId.setRevision(revision);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.ncHoldRelHistId.setBusinessUnit(businessUnit);
    }

    public String getIsOnHold() {
        return isOnHold;
    }

    public void setIsOnHold(String isOnHold) {
        this.isOnHold = isOnHold;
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
    
    public NcHoldRelHistId getNcHoldRelHistId() {
        return ncHoldRelHistId;
    }
    
    public void setNcHoldRelHistId(NcHoldRelHistId ncHoldRelHistId) {
        this.ncHoldRelHistId = ncHoldRelHistId;
        this.ncsn = ncHoldRelHistId.getNcsn();
        this.revision = ncHoldRelHistId.getRevision();
        this.businessUnit = ncHoldRelHistId.getBusinessUnit();
    }
}
