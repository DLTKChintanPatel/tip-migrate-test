package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class IpCommToCritExtId implements Serializable {
    @Column(name = "IP_COMM_TO_CRIT_PK")
    private long ipCommToCritPk;

    public IpCommToCritExtId() {
    }

    public long getIpCommToCritPk() {
        return ipCommToCritPk;
    }

    public void setIpCommToCritPk(long ipCommToCritPk) {
        this.ipCommToCritPk = ipCommToCritPk;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof IpCommToCritExtId that)) return false;
        return getIpCommToCritPk() == that.getIpCommToCritPk();
    }

    @Override
    public int hashCode() {
        return Objects.hash(getIpCommToCritPk());
    }
}