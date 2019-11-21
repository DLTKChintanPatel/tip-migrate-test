// LINT_TAG DE639DD929ADD8351FCDB55A06BE394385E5EDC28E996E7775AB6124468AE6DF

package com.tiptech.tipqadatamodel.domain;

import java.sql.SQLException;
import java.util.Date;

public class StgProject extends StgMasterBase {
    
    private long projectId;
    private String project;
    private String projectDesc;
    private long hostProjectId;
    private long taskId;
    private String taskNumber;
    private String taskName;
    private String contract;
    private String priorityRating;
    private String useProjMrbAppr;
    
    public StgProject(long projectId, String project, String projectDesc, long hostProjectId, long taskId, String taskNumber, String taskName, String contract, String priorityRating, String useProjMrbAppr, String businessUnit, String transType, String rStatus, int errorCode, String errorMsg, String hostOrganization, Date hostLastImportDate, String hostMrpType, Date hostLastModifiedDate) throws SQLException {
        
        this.projectId = projectId;
        this.project = project;
        this.projectDesc = projectDesc;
        this.hostProjectId = hostProjectId;
        this.taskId = taskId;
        this.taskNumber = taskNumber;
        this.taskName = taskName;
        this.contract = contract;
        this.priorityRating = priorityRating;
        this.useProjMrbAppr = useProjMrbAppr;
        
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

    public StgProject() {
        super();
    }
    
    public long getProjectId() {
        return projectId;
    }

    public void setProjectId(long projectId) {
        this.projectId = projectId;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }
    
    public long getHostProjectId() {
        return hostProjectId;
    }

    public void setHostProjectId(long hostProjectId) {
        this.hostProjectId = hostProjectId;
    }

    public String getProjectDesc() {
        return projectDesc;
    }

    public void setProjectDesc(String projectDesc) {
        this.projectDesc = projectDesc;
    }

    public long getTaskId() {
        return taskId;
    }

    public void setTaskId(long taskId) {
        this.taskId = taskId;
    }

    public String getTaskNumber() {
        return taskNumber;
    }

    public void setTaskNumber(String taskNumber) {
        this.taskNumber = taskNumber;
    }

    public String getTaskName() {
        return taskName;
    }

    public void setTaskName(String taskName) {
        this.taskName = taskName;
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

    public String getUseProjMrbAppr() {
        return useProjMrbAppr;
    }

    public void setUseProjMrbAppr(String useProjMrbAppr) {
        this.useProjMrbAppr = useProjMrbAppr;
    }
    
 
}
