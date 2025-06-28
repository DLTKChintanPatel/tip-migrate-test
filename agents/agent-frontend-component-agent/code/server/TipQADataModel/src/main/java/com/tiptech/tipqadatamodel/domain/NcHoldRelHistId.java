package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class NcHoldRelHistId implements Serializable {
    private long ncsn;
    private long revision;
    private String businessUnit;


    public NcHoldRelHistId(){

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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof NcHoldRelHistId that)) return false;
        return getNcsn() == that.getNcsn() &&  getRevision() == that.getRevision() && getBusinessUnit().equals(that.getBusinessUnit());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getNcsn(), getRevision(), getBusinessUnit());
    }
}
