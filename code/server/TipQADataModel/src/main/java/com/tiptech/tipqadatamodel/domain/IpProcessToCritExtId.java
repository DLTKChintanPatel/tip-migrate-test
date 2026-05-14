package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class IpProcessToCritExtId implements Serializable {

    @Column(name = "IP_PROCESS_TO_CRIT_PK")
    private long ipProcessToCritPk;

    public IpProcessToCritExtId(){}

    public long getIpProcessToCritPk() {
        return ipProcessToCritPk;
    }

    public void setIpProcessToCritPk(long ipProcessToCritPk) {
        this.ipProcessToCritPk = ipProcessToCritPk;
    }


    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        IpProcessToCritExtId that = (IpProcessToCritExtId) o;
        return ipProcessToCritPk == that.ipProcessToCritPk;
    }

    @Override
    public int hashCode() {
        return Objects.hash(ipProcessToCritPk);
    }
}