// LINT_TAG 64B125343ECBF7ADA02ADFC48A3FBB62F3A74BC43799478CCFF7CBF5D56DF5F2
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;

public class GBinLocationCodes extends DomainBase {
    private long gBinLocationCodesPk;
    private String binLocationCode;
    private String binLocationCodeDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;
    private String fieldName;
    
    // nondb has extension table
    private String revisedBy;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date dateRevised;

    // one-to-one
    private GBinLocationCodesExt gBinLocationCodesExt;
    
    public GBinLocationCodes() {
        
    }
    
    public long getgBinLocationCodesPk() {
        return gBinLocationCodesPk;
    }

    public void setgBinLocationCodesPk(long gBinLocationCodesPk) {
        this.gBinLocationCodesPk = gBinLocationCodesPk;
    }

    public String getBinLocationCode() {
        return binLocationCode;
    }

    public void setBinLocationCode(String binLocationCode) {
        this.binLocationCode = binLocationCode;
    }

    public String getBinLocationCodeDesc() {
        return binLocationCodeDesc;
    }

    public void setBinLocationCodeDesc(String binLocationCodeDesc) {
        this.binLocationCodeDesc = binLocationCodeDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getFieldName() {
        return fieldName;
    }

    public void setFieldName(String fieldName) {
        this.fieldName = fieldName;
    }

    public GBinLocationCodesExt getgBinLocationCodesExt() {
        return gBinLocationCodesExt;
    }

    public void setgBinLocationCodesExt(GBinLocationCodesExt gBinLocationCodesExt) {
        this.gBinLocationCodesExt = gBinLocationCodesExt;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }
}
