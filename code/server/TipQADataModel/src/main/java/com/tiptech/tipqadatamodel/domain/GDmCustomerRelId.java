package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

public class GDmCustomerRelId implements Serializable {
    private long gCustomerPk;
    private long dmDocumentPk;

    public GDmCustomerRelId() {
    }

    public long getgCustomerPk() {
        return gCustomerPk;
    }

    public void setgCustomerPk(long gCustomerPk) {
        this.gCustomerPk = gCustomerPk;
    }

    public long getDmDocumentPk() {
        return dmDocumentPk;
    }

    public void setDmDocumentPk(long dmDocumentPk) {
        this.dmDocumentPk = dmDocumentPk;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GDmCustomerRelId that)) return false;
        return getgCustomerPk() == that.getgCustomerPk() && getDmDocumentPk() == that.getDmDocumentPk();
    }

    @Override
    public int hashCode() {
        return Objects.hash(getgCustomerPk(), getDmDocumentPk());
    }
}
