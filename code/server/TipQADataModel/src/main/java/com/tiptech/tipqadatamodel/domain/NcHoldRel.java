// LINT_TAG 7A238A49BFAC552ABD82A1320121FA24AF1B508E39DB20BB69B791B4DA4309B1

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.io.Serializable;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Anand
 */
@Entity
@Table(name = "NC_HOLD_REL")
public class NcHoldRel  implements Serializable{
    @EmbeddedId
    private NcHoldRelId ncHoldRelId;
    @Transient
    private long ncsn;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Transient
    private String businessUnit;
    @Column(name = "IS_ON_HOLD", nullable = false, length = 1)
    private String isOnHold;
    @Column(name = "WHO_MODIFIED", nullable = false, length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", nullable = false, length = 7)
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