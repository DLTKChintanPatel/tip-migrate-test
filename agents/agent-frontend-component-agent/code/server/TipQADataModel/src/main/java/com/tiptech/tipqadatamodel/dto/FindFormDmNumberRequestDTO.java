// LINT_TAG 58A46D11803213EE623D0D6E6C2F8918B5FE024F5FDC34AF04E9E0A07C7FE968
package com.tiptech.tipqadatamodel.dto;

public class FindFormDmNumberRequestDTO extends BaseRequestDTO{
    
    private Long dmsn;
    private String docTitle;
    private String dmCategory;
    private String dmTypeCode;
    private String dmReferenceDoc;
    private String factoryCode;
    private String location;
    private String keyword;
    private String dmStatus;
    private boolean filterNullCmRecordPk;

    public Long getDmsn() {
        return dmsn;
    }

    public void setDmsn(Long dmsn) {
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

    public String getKeyword() {
        return keyword;
    }

    public void setKeyword(String keyword) {
        this.keyword = keyword;
    }

    public String getDmStatus() {
        return dmStatus;
    }

    public void setDmStatus(String dmStatus) {
        this.dmStatus = dmStatus;
    }

    public boolean isFilterNullCmRecordPk() {
        return filterNullCmRecordPk;
    }

    public void setFilterNullCmRecordPk(boolean filterNullCmRecordPk) {
        this.filterNullCmRecordPk = filterNullCmRecordPk;
    }
}
