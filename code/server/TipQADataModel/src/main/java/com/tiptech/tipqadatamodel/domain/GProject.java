// LINT_TAG 73B0CE317253710113A095E06C302C0514683E45F639659133A3C4160467CD9C
package com.tiptech.tipqadatamodel.domain;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.sql.SQLException;
import java.util.Date;


public class GProject extends StgMasterBase {
    
    private long gProjectPK;
    private long hostProjectId;
    private String project;
    private String projectDesc;
    private long taskId;
    private String taskNumber;
    private String taskName;
    private String contract;
    private String contractType;
    private String priorityRating;
    private String useProjMrbAppr;
    private String appliesToFracas;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    
    
    public GProject(long gProjectPK, Long hostProjectId, String project, String projectDesc, long taskId, String taskNumber, String taskName, String contract, String contractType, String priorityRating, String appliesToFracas, String whoModified, Date dateModified, String businessUnit, String transType, String rStatus, int errorCode, String errorMsg, String hostOrganization, Date hostLastImportDate, String hostMrpType) throws SQLException {
        this.gProjectPK = gProjectPK;
        this.hostProjectId = hostProjectId == null ? 0 : hostProjectId;
        this.project = project;
        this.projectDesc = projectDesc;
        this.taskId = taskId;
        this.taskNumber = taskNumber;
        this.taskName = taskName;
        this.contract = contract;
        this.contractType = contractType;
        this.priorityRating = priorityRating;
        this.appliesToFracas = appliesToFracas;
        this.whoModified = whoModified;
        this.dateModified = dateModified;
        
        super.setBusinessUnit(businessUnit);
        super.setTransType(transType);
        super.setrStatus(rStatus);
        super.setErrorCode(errorCode);
        super.setErrorMsg(errorMsg);
        super.setHostLastImportDate(hostLastImportDate);
        super.setHostOrganization(hostOrganization);
        super.setHostMrpType(hostMrpType);
        //super.setHostLastModifiedDate(hostLastModifiedDate);
    }
    
    public GProject(){
        super();
        this.hostProjectId = 0;
    }
    
    
    public long getgProjectPK() {
        return gProjectPK;
    }

    public void setgProjectPK(long gProjectPK) {
        this.gProjectPK = gProjectPK;
    }

    public long getHostProjectId() {
        return hostProjectId;
    }

    public void setHostProjectId(Long hostProjectId) {
        this.hostProjectId = hostProjectId == null ? 0 : hostProjectId;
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

    public String getContractType() {
        return contractType;
    }

    public void setContractType(String contractType) {
        this.contractType = contractType;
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

    public String getAppliesToFracas() {
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
    
}
