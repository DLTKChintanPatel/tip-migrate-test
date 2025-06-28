package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

public class IpTypeExt {
    private long ipTypePk;
    private String businessUnit;
    private long typeRev;
    private String typeCode;
    private String invokeTraceabilityControlIp;

    private String promptUserForComInpRev;
    private String forceReversalComment;
    public String getInvokeTraceabilityControlIp() {
        return invokeTraceabilityControlIp;
    }

    public void setInvokeTraceabilityControlIp(String invokeTraceabilityControlIp) {
        this.invokeTraceabilityControlIp = invokeTraceabilityControlIp;
    }

    @JsonIgnore
    private IpType ipType;

    public long getIpTypePk() {
        return ipTypePk;
    }

    public void setIpTypePk(long ipTypePk) {
        this.ipTypePk = ipTypePk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }


    public IpType getIpType() {
        return ipType;
    }

    public void setIpType(IpType ipType) {
        this.ipType = ipType;
    }

    public String getPromptUserForComInpRev() {
        return promptUserForComInpRev;
    }

    public void setPromptUserForComInpRev(String promptUserForComInpRev) {
        this.promptUserForComInpRev = promptUserForComInpRev;
    }

    public String getForceReversalComment() {
        return forceReversalComment;
    }

    public void setForceReversalComment(String forceReversalComment) {
        this.forceReversalComment = forceReversalComment;
    }
}
