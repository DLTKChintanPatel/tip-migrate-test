
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.sql.Clob;

public class StgContract extends StgMasterBase {
    
    private long contractId;
    private String project;
    private String projectDesc;
    private String contract;
    private String priorityRating;

 
    public StgContract(long contractId, String project, String projectDesc, String contract, String priorityRating, String businessUnit, String transType, String rStatus, Boolean errorCode, Clob errorMsg, String hostOrganization, Date hostLastImportDate, String hostMrpType, Date hostLastModifiedDate) {
        this.contractId = contractId;
        this.project = project;
        this.projectDesc = projectDesc;
        this.contract = contract;
        this.priorityRating = priorityRating;
        
        super.setBusinessUnit(businessUnit);
        super.setTransType(transType);
        super.setrStatus(rStatus);
        super.setErrorCode(errorCode);
        super.setErrorMsg(errorMsg);
        super.setHostLastImportDate(hostLastImportDate);
        super.setHostOrganization(hostOrganization);
        super.setHostMrpType(hostMrpType);
        super.setHostLastModifiedDate(hostLastModifiedDate);
        
    }

    public StgContract() {
        super();
    }
    
    
    public long getContractId() {
        return contractId;
    }

    public void setContractId(long contractId) {
        this.contractId = contractId;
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
}
