// LINT_TAG 56E43F29037E920B525520FB74101EC1E4C67398D5E61F3E184745B734D537E
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author tab
 */
public class DMDocumentDTO {
    
    private BigDecimal dmsn;
    private String docTitle;
    private String docRev;
    private String filename;
    private String dmCategory;
    private String dmTypeCode;
    private String dmReferenceDoc;
    private String factoryCode;
    private String location;
    private BigDecimal dmrsn;
    private String businessUnit;
    private String dmStatus;

    public BigDecimal getDmsn() {
        return dmsn;
    }

    public void setDmsn(BigDecimal dmsn) {
        this.dmsn = dmsn;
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

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public String getDmCategory() {
        return dmCategory;
    }

    public void setDmCategory(String dmCategory) {
        this.dmCategory = dmCategory;
    }

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public String getDmReferenceDoc() {
        return dmReferenceDoc;
    }

    public void setDmReferenceDoc(String dmReferenceDoc) {
        this.dmReferenceDoc = dmReferenceDoc;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public BigDecimal getDmrsn() {
        return dmrsn;
    }

    public void setDmrsn(BigDecimal dmrsn) {
        this.dmrsn = dmrsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDmStatus() {
        return dmStatus;
    }

    public void setDmStatus(String dmStatus) {
        this.dmStatus = dmStatus;
    }
    
    
}
