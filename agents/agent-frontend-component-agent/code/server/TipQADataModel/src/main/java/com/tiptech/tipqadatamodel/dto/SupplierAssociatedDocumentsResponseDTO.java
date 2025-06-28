/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author lgh
 */
public class SupplierAssociatedDocumentsResponseDTO extends BaseDTO{
    private String siteCode;
    private BigDecimal dmsn;
    private String fileName;
    private String docTitle;
    private String docRev;
    private String dmStatus;
    private String dmTypeCode;
    private String dmCategory;
    private String deptNumber;
    private String docAuthor;
    private String owner;
    private String businessUnit;
    private Date docReviewDate;
    private boolean docSuperseded;
    private String alwViewObsDoc;
    private String alwViewExpReviewDateDoc;
    private String alwViewSupersededDoc;

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public BigDecimal getDmsn() {
        return dmsn;
    }

    public void setDmsn(BigDecimal dmsn) {
        this.dmsn = dmsn;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public Date getDocReviewDate() {
        return docReviewDate;
    }

    public void setDocReviewDate(Date docReviewDate) {
        this.docReviewDate = docReviewDate;
    }

    public boolean isDocSuperseded() {
        return docSuperseded;
    }

    public void setDocSuperseded(boolean docSuperseded) {
        this.docSuperseded = docSuperseded;
    }

    public String getAlwViewObsDoc() {
        return alwViewObsDoc;
    }

    public void setAlwViewObsDoc(String alwViewObsDoc) {
        this.alwViewObsDoc = alwViewObsDoc;
    }

    public String getAlwViewExpReviewDateDoc() {
        return alwViewExpReviewDateDoc;
    }

    public void setAlwViewExpReviewDateDoc(String alwViewExpReviewDateDoc) {
        this.alwViewExpReviewDateDoc = alwViewExpReviewDateDoc;
    }

    public String getAlwViewSupersededDoc() {
        return alwViewSupersededDoc;
    }

    public void setAlwViewSupersededDoc(String alwViewSupersededDoc) {
        this.alwViewSupersededDoc = alwViewSupersededDoc;
    }

}
