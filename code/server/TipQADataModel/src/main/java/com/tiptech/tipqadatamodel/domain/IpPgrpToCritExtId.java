package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class IpPgrpToCritExtId implements Serializable {


    @Column(name = "IP_PGRP_TO_CRIT_PK")
    private long ipPgrpToCritPk;

    public IpPgrpToCritExtId(){}

    public long getIpPgrpToCritPk() {
        return ipPgrpToCritPk;
    }

    public void setIpPgrpToCritPk(long ipPgrpToCritPk) {
        this.ipPgrpToCritPk = ipPgrpToCritPk;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        IpPgrpToCritExtId that = (IpPgrpToCritExtId) o;
        return ipPgrpToCritPk == that.ipPgrpToCritPk;
    }

    @Override
    public int hashCode() {
        return Objects.hash(ipPgrpToCritPk);
    }
}