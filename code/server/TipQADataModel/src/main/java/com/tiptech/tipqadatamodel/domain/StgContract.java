
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;
import com.fasterxml.jackson.annotation.JsonProperty;

public class StgContract extends DomainBase {
    private long   StgContractPk;
    private String project;
    private String projectDesc;
    private String contract;
    private String priorityRating;
    private String businessUnit;
    private String transType;
    private String rStatus;
    private Long errorCode;
    private String errorMsg;

    public StgContract(String project, String projectDesc, String contract, String priorityRating, String businessUnit, String transType, String rStatus, Long errorCode, String errorMsg) {
        this.project = project;
        this.projectDesc = projectDesc;
        this.contract = contract;
        this.priorityRating = priorityRating;
        this.businessUnit = businessUnit;
        this.transType = transType;
        this.rStatus = rStatus;
        this.errorCode = errorCode;
        this.errorMsg = errorMsg;
    }
    
    

    public StgContract() {
        
    }
    
    
    public long getStgContractPk() {
        return StgContractPk;
    }

    public void setStgContractPk(long StgContractPk) {
        this.StgContractPk = StgContractPk;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getProjectDesc() {
        return projectDesc;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getPriorityRating() {
        return priorityRating;
    }

    public void setPriorityRating(String priorityRating) {
        this.priorityRating = priorityRating;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTransType() {
        return transType;
    }

    public void setTransType(String transType) {
        this.transType = transType;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public Long getErrorCode() {
        return errorCode;
    }

    public void setErrorCode(Long errorCode) {
        this.errorCode = errorCode;
    }

    public String getErrorMsg() {
        return errorMsg;
    }

    public void setErrorMsg(String errorMsg) {
        this.errorMsg = errorMsg;
    }

}
