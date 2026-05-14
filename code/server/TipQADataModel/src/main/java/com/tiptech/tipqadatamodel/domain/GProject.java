// LINT_TAG 4546B48B633DCEAA18CB7E1C9E25380DA736365C27F8EA4F135D413E57F96853
package com.tiptech.tipqadatamodel.domain;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.sql.SQLException;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "G_PROJECT")
public class GProject extends StgMasterBase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_PROJECT_PK")
    private long gProjectPK;
    @Column(name = "HOST_PROJECT_ID")
    private long hostProjectId;
    @Column(name = "PROJECT", nullable = false, length = 50)
    private String project;
    @Column(name = "PROJECT_DESC", length = 60)
    private String projectDesc;
    @Transient
    private long taskId;
    @Transient
    private String taskNumber;
    @Transient
    private String taskName;
    @Column(name = "CONTRACT", length = 130)
    private String contract;
    @Column(name = "CONTRACT_TYPE", length = 125)
    private String contractType;
    @Column(name = "PRIORITY_RATING", length = 30)
    private String priorityRating;
    @Column(name = "USE_PROJ_MRB_APPR", nullable = false, length = 1)
    private String useProjMrbAppr;
    @Column(name = "APPLIES_TO_FRACAS", nullable = false, length = 1)
    private String appliesToFracas;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 8)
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