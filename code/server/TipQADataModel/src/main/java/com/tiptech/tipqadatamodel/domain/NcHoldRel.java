// LINT_TAG 494B8D969BA2A2D8187E8B5F9976DE09DB84032E99136AAC1009EA07D69103BF

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.io.Serializable;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class NcHoldRel  implements Serializable{
    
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
    }
     
    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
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
