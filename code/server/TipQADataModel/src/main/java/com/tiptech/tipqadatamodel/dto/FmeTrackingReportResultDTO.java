// LINT_TAG AAD2D0CBCC2BBEA9D63A0542E376813199BE24E751FA590667E5E420E118FD79
package com.tiptech.tipqadatamodel.dto;

import static java.util.Objects.isNull;

public class FmeTrackingReportResultDTO {
    private String fmenumber;
    private String fmeStatus;
    private String owner;
    private String fmePn;
    private String function;
    private String failureMode;
    private String causes;
    private Long rpn;
    private String canumber;
    private String caStatus;

    public FmeTrackingReportResultDTO() {}

    public FmeTrackingReportResultDTO(Object[] item) {
        int i = 0;
        this.fmenumber = (String) item[i++];
        this.fmeStatus = (String) item[i++];
        this.owner = (String) item[i++];
        this.fmePn = (String) item[i++];
        this.function = (String) item[i++];
        this.failureMode = (String) item[i++];
        this.causes = (String) item[i++];
        this.rpn = !isNull(item[i]) ? ((Number)item[i]).longValue() : null;
        i++;
        this.canumber = (String) item[i++];
        this.caStatus = (String) item[i++];
    }

    public String getFmePn() {
        return fmePn;
    }

    public void setFmePn(String fmePn) {
        this.fmePn = fmePn;
    }

    public String getFmenumber() {
        return fmenumber;
    }

    public void setFmenumber(String fmenumber) {
        this.fmenumber = fmenumber;
    }

    public String getFmeStatus() {
        return fmeStatus;
    }

    public void setFmeStatus(String fmeStatus) {
        this.fmeStatus = fmeStatus;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public String getFunction() {
        return function;
    }

    public void setFunction(String function) {
        this.function = function;
    }

    public String getFailureMode() {
        return failureMode;
    }

    public void setFailureMode(String failureMode) {
        this.failureMode = failureMode;
    }

    public String getCauses() {
        return causes;
    }

    public void setCauses(String causes) {
        this.causes = causes;
    }

    public Long getRpn() {
        return rpn;
    }

    public void setRpn(Long rpn) {
        this.rpn = rpn;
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
