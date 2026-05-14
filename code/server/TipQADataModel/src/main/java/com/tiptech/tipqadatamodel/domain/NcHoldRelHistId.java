package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class NcHoldRelHistId implements Serializable {
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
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