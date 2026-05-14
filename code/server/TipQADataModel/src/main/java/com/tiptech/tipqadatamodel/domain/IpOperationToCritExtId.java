package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class IpOperationToCritExtId implements Serializable {
    @Column(name = "IP_OPERATION_TO_CRIT_PK")
    private Long ipOperationToCritPk;

    public IpOperationToCritExtId() {
    }

    public Long getIpOperationToCritPk() {
        return ipOperationToCritPk;
    }

    public void setIpOperationToCritPk(Long ipOperationToCritPk) {
        this.ipOperationToCritPk = ipOperationToCritPk;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof IpOperationToCritExtId that)) return false;
        return getIpOperationToCritPk().equals(that.getIpOperationToCritPk());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getIpOperationToCritPk());
    }
}