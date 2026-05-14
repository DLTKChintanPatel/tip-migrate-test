package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Date;

public class AmCommToCritHistId implements Serializable {
    private static final long serialVersionUID = 1L;

    private String commRefNum;
    private String critCode;
    private String businessUnit;
    private Date dateModified;

    public AmCommToCritHistId() {}

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof AmCommToCritHistId)) return false;
        AmCommToCritHistId other = (AmCommToCritHistId) o;
        return java.util.Objects.equals(commRefNum, other.commRefNum) &&
                java.util.Objects.equals(critCode, other.critCode) &&
                java.util.Objects.equals(businessUnit, other.businessUnit) &&
                java.util.Objects.equals(dateModified, other.dateModified);
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(commRefNum, critCode, businessUnit, dateModified);
    }
}
