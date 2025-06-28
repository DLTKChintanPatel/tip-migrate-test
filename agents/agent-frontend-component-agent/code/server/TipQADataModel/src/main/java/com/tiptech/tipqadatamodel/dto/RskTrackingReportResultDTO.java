// LINT_TAG 56AF057CDCA32C464442E6B271022D309FD5DCEDD0A25075F7B0335AA00EB13E
package com.tiptech.tipqadatamodel.dto;

import static java.util.Objects.isNull;

public class RskTrackingReportResultDTO {
    private String rsknumber;
    private String rskStatus;
    private String owner;
    private Long taskSequence;
    private String risk;
    private String ptAreasOfImp;
    private String riskImpact;
    private Long riskRatio;
    private String canumber;
    private String caStatus;

    public RskTrackingReportResultDTO() {}

    public RskTrackingReportResultDTO(Object[] item) {
        int i = 0;
        this.rsknumber = (String) item[i++];
        this.rskStatus = (String) item[i++];
        this.owner = (String) item[i++];
        this.taskSequence = !isNull(item[i]) ? ((Number)item[i]).longValue() : null;
        i++;
        this.risk = (String) item[i++];
        this.ptAreasOfImp = (String) item[i++];
        this.riskImpact = (String) item[i++];
        this.riskRatio = !isNull(item[i]) ? ((Number)item[i]).longValue() : null;
        i++;
        this.canumber = (String) item[i++];
        this.caStatus = (String) item[i++];
    }

    public String getRsknumber() {
        return rsknumber;
    }

    public void setRsknumber(String rsknumber) {
        this.rsknumber = rsknumber;
    }

    public String getRskStatus() {
        return rskStatus;
    }

    public void setRskStatus(String rskStatus) {
        this.rskStatus = rskStatus;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public Long getTaskSequence() {
        return taskSequence;
    }

    public void setTaskSequence(Long taskSequence) {
        this.taskSequence = taskSequence;
    }

    public String getRisk() {
        return risk;
    }

    public void setRisk(String risk) {
        this.risk = risk;
    }

    public String getPtAreasOfImp() {
        return ptAreasOfImp;
    }

    public void setPtAreasOfImp(String ptAreasOfImp) {
        this.ptAreasOfImp = ptAreasOfImp;
    }

    public String getRiskImpact() {
        return riskImpact;
    }

    public void setRiskImpact(String riskImpact) {
        this.riskImpact = riskImpact;
    }

    public Long getRiskRatio() {
        return riskRatio;
    }

    public void setRiskRatio(Long riskRatio) {
        this.riskRatio = riskRatio;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }
}
