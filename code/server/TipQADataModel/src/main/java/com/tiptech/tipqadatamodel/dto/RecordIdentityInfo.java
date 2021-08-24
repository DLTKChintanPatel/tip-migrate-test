// LINT_TAG 470A430DFC11E1400B2CCAFEF373B13FDD47FCD020F23D88C8CE9D2B95250994
package com.tiptech.tipqadatamodel.dto;

public class RecordIdentityInfo {
    private long pk;
    private String code;
    private String businessUnit;
    private long revision;
    private long extPk;
    private long typeKey;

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

    public long getTypeKey() {
        return typeKey;
    }

    public void setTypeKey(long typeKey) {
        this.typeKey = typeKey;
    }
}
