// LINT_TAG 7A238A49BFAC552ABD82A1320121FA24AF1B508E39DB20BB69B791B4DA4309B1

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
public class NcHoldRel  implements Serializable{
    private NcHoldRelId ncHoldRelId;
    private long ncsn;
    private long revision;
    private String businessUnit;
    private String isOnHold;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    
    public NcHoldRel() {
        super();
        this.ncHoldRelId = new NcHoldRelId();
    }

    public NcHoldRelId getNcHoldRelId() {
        return ncHoldRelId;
    }

    public void setNcHoldRelId(NcHoldRelId ncHoldRelId) {
        this.ncHoldRelId = ncHoldRelId;
        this.ncsn = ncHoldRelId.getNcsn();
        this.businessUnit = ncHoldRelId.getBusinessUnit();
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
        this.ncHoldRelId.setNcsn(ncsn);
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.ncHoldRelId.setBusinessUnit(businessUnit);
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

    @Override
    public String toString() {
        return "NcHoldRel{" + "ncsn=" + ncsn + ", revision=" + revision + ", businessUnit=" + businessUnit + ", isOnHold=" + isOnHold + ", whoModified=" + whoModified + ", dateModified=" + dateModified + '}';
    }
    
    
}
