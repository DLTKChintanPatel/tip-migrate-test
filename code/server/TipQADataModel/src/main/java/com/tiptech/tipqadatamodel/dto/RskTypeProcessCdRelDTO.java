// LINT_TAG 34BC22793E7ABF62BE0AF40AB8768672ADFB660C6004DBAE4C386F4A3F5C64FD
package com.tiptech.tipqadatamodel.dto;

public class RskTypeProcessCdRelDTO {

    private long rskTypeProcessCdRelPk;
    private String rskType;
    private String processCode;
    private String processDesc;
    private String businessUnit;
    private String origBusinessUnit;

    public long getRskTypeProcessCdRelPk() {
        return rskTypeProcessCdRelPk;
    }

    public void setRskTypeProcessCdRelPk(long rskTypeProcessCdRelPk) {
        this.rskTypeProcessCdRelPk = rskTypeProcessCdRelPk;
    }

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getProcessDesc() {
        return processDesc;
    }

    public void setProcessDesc(String processDesc) {
        this.processDesc = processDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    @Override
    public String toString() {
        return "RskTypeProcessCdRelDTO{" + "rskTypeProcessCdRelPk=" + rskTypeProcessCdRelPk + ", rskType=" + rskType + ", processCode=" + processCode + ", processDesc=" + processDesc + ", businessUnit=" + businessUnit + ", origBusinessUnit=" + origBusinessUnit + '}';
    }




}


