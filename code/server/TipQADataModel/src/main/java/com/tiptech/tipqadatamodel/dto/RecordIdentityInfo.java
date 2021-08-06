// LINT_TAG D92B326AF25899B95DE0079E454B3CBEFA78E68CA1389827A4726618EBBA232D
package com.tiptech.tipqadatamodel.dto;

public class RecordIdentityInfo {
    private long pk;
    private String code;
    private String businessUnit;
    private long revision;
    private long extPk;

    public long getPk() {
        return pk;
    }

    public void setPk(long pk) {
        this.pk = pk;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public long getExtPk() {
        return extPk;
    }

    public void setExtPk(long extPk) {
        this.extPk = extPk;
    }
}
