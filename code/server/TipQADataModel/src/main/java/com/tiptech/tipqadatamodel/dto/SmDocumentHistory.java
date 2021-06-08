// LINT_TAG 80C2A6A6C77C74E9BA100B8E085A9815D58C1545EC9D4597B914863321B44865
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class SmDocumentHistory implements SupplierHistoryResponseInt {
    private long dmsn;
    private String documentIdentifier;
    private String docTitle;
    private String docRev;
    private String dmStatus;
    private String dmTypeCode;
    private String dmCategory;
    private String deptNumber;
    private String docAuthor;
    private String owner;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String filename;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date docReviewDate;
    private long dmrsn;
    private String RStatus;
    private long supplierRevision;
    private long gDmVendorRelHistPk;

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getDocumentIdentifier() {
        return documentIdentifier;
    }

    public void setDocumentIdentifier(String documentIdentifier) {
        this.documentIdentifier = documentIdentifier;
    }

    public String getDocTitle() {
        return docTitle;
    }

    public void setDocTitle(String docTitle) {
        this.docTitle = docTitle;
    }

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getDmStatus() {
        return dmStatus;
    }

    public void setDmStatus(String dmStatus) {
        this.dmStatus = dmStatus;
    }

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public String getDmCategory() {
        return dmCategory;
    }

    public void setDmCategory(String dmCategory) {
        this.dmCategory = dmCategory;
    }

    public String getDeptNumber() {
        return deptNumber;
    }

    public void setDeptNumber(String deptNumber) {
        this.deptNumber = deptNumber;
    }

    public String getDocAuthor() {
        return docAuthor;
    }

    public void setDocAuthor(String docAuthor) {
        this.docAuthor = docAuthor;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public Date getDocReviewDate() {
        return docReviewDate;
    }

    public void setDocReviewDate(Date docReviewDate) {
        this.docReviewDate = docReviewDate;
    }

    public long getDmrsn() {
        return dmrsn;
    }

    public void setDmrsn(long dmrsn) {
        this.dmrsn = dmrsn;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    @Override
    public long getSupplierRevision() {
        return supplierRevision;
    }

    @Override
    public String getMainRecordIdentity() {
        return String.valueOf(dmsn);
    }

    @Override
    public long getMtsnForHistory() {
        return 0;
    }

    @Override
    public long getAttachmentGrpForHistory() {
        return 0;
    }

    public void setSupplierRevision(long supplierRevision) {
        this.supplierRevision = supplierRevision;
    }

    public long getgDmVendorRelHistPk() {
        return gDmVendorRelHistPk;
    }

    public void setgDmVendorRelHistPk(long gDmVendorRelHistPk) {
        this.gDmVendorRelHistPk = gDmVendorRelHistPk;
    }
}
