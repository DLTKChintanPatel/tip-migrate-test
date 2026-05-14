package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

@Embeddable
public class GDmCustomerRelId implements Serializable {
    private GCustomer gCustomer;
    private DmDocument dmDocument;

    public GDmCustomerRelId() {
        this.gCustomer = new GCustomer();
        this.dmDocument = new DmDocument();
    }

    public GDmCustomerRelId(long gCustomerPk, long DmDocumentPk) {
        this.gCustomer = new GCustomer();
        this.dmDocument = new DmDocument();

        this.gCustomer.setGCustomerPk(gCustomerPk);
        this.dmDocument.setDmDocumentPk(DmDocumentPk);
    }

    public GCustomer getgCustomer() {
        return gCustomer;
    }

    public void setgCustomer(GCustomer gCustomer) {
        this.gCustomer = gCustomer;
    }

    public DmDocument getDmDocument() {
        return dmDocument;
    }

    public void setDmDocument(DmDocument dmDocument) {
        this.dmDocument = dmDocument;
    }

//    @Override
//    public boolean equals(Object o) {
//        if (this == o) return true;
//        if (!(o instanceof GDmCustomerRelId that)) return false;
//        return getgCustomerPk() == that.getgCustomerPk() && getDmDocumentPk() == that.getDmDocumentPk();
//    }

    @Override
    public boolean equals(Object o) {
        if (this.equals(o)) return true;
        if (!(o instanceof GDmCustomerRelId)) return false;
        GDmCustomerRelId that = (GDmCustomerRelId) o;
        return Objects.equals(getgCustomer().getGCustomerPk(), that.getgCustomer().getGCustomerPk()) &&
                Objects.equals(getDmDocument().getDmDocumentPk(), that.getDmDocument().getDmDocumentPk());
    }


    @Override
    public int hashCode() {
        return Objects.hash(getgCustomer().getGCustomerPk(), getDmDocument().getDmDocumentPk());
    }
}