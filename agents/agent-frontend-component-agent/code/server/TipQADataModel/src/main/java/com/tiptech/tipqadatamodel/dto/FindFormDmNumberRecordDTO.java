// LINT_TAG EAFE0D8ECE8AFF65B06C6A094D7D6DD71FC5EAC6AD9698F3E27A9F93938FAB42
package com.tiptech.tipqadatamodel.dto;

public class FindFormDmNumberRecordDTO {

    private long dmsn;
    private String docTitle;
    private String dmCategory;
    private String dmTypeCode;
    private String dmReferenceDoc;
    private String factoryCode;
    private String location;
    private String docRev;
    private String dmStatus;

    public FindFormDmNumberRecordDTO(Object[] element) {
        this.dmsn = element[0] == null ? null : ((Number) element[0]).longValue();
        this.docTitle = (String) element[1];
        this.dmCategory = (String) element[2];
        this.dmTypeCode = (String) element[3];
        this.dmReferenceDoc = (String) element[4];
        this.factoryCode = (String) element[5];
        this.location = (String) element[6];
        this.docRev = (String) element[7];
        this.dmStatus = (String) element[8];
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getDocTitle() {
        return docTitle;
    }

    public void setDocTitle(String docTitle) {
        this.docTitle = docTitle;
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
}
