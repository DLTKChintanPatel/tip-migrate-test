package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Date;

public class AmProcessToCritHistId implements Serializable {
    private static final long serialVersionUID = 1L;

    private String processCode;
    private String critCode;
    private String businessUnit;
    private Date dateModified;

    public AmProcessToCritHistId() {}

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof AmProcessToCritHistId)) return false;
        AmProcessToCritHistId other = (AmProcessToCritHistId) o;
        return java.util.Objects.equals(processCode, other.processCode) &&
                java.util.Objects.equals(critCode, other.critCode) &&
                java.util.Objects.equals(businessUnit, other.businessUnit) &&
                java.util.Objects.equals(dateModified, other.dateModified);
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(processCode, critCode, businessUnit, dateModified);
    }
}
