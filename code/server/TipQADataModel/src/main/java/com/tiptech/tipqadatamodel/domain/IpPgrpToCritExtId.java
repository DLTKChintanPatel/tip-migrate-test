package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class IpPgrpToCritExtId implements Serializable {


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
