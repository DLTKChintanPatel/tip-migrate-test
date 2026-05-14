package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "IP_TYPE_EXT")
public class IpTypeExt {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "IP_TYPE_PK")
    private long ipTypePk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "TYPE_REV", nullable = false)
    private long typeRev;
    @Column(name = "TYPE_CODE", nullable = false, length = 10)
    private String typeCode;
    @Column(name = "INVOKE_TRACEABILITY_CONTROL_IP", nullable = false, length = 1)
    private String invokeTraceabilityControlIp;

    @Column(name = "PROMPT_USER_FOR_COM_INP_REV", nullable = false, length = 1)
    private String promptUserForComInpRev;
    @Column(name = "FORCE_REVERSAL_COMMENT", nullable = false, length = 1)
    private String forceReversalComment;
    public String getInvokeTraceabilityControlIp() {
        return invokeTraceabilityControlIp;
    }

    public void setInvokeTraceabilityControlIp(String invokeTraceabilityControlIp) {
        this.invokeTraceabilityControlIp = invokeTraceabilityControlIp;
    }

    @JsonIgnore
    @Transient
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