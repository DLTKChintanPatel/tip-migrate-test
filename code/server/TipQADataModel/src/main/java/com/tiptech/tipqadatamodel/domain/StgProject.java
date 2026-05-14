// LINT_TAG DE639DD929ADD8351FCDB55A06BE394385E5EDC28E996E7775AB6124468AE6DF

package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_PROJECT")
public class StgProject extends StgMasterBase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "PROJECT_ID")
    private long projectId;
    @Column(name = "PROJECT", nullable = false, length = 50)
    private String project;
    @Column(name = "PROJECT_DESC", length = 60)
    private String projectDesc;
    @Column(name = "HOST_PROJECT_ID")
    private long hostProjectId;
    @Column(name = "TASK_ID")
    private long taskId;
    @Column(name = "TASK_NUMBER", length = 30)
    private String taskNumber;
    @Column(name = "TASK_NAME", length = 60)
    private String taskName;
    @Column(name = "CONTRACT", length = 130)
    private String contract;
    @Column(name = "PRIORITY_RATING", length = 30)
    private String priorityRating;
    @Column(name = "USE_PROJ_MRB_APPR", nullable = false, length = 1)
    private String useProjMrbAppr;
    
    public StgProject() {
        super();
        this.hostProjectId = 0;
        this.taskId = 0;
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

    public void setHostProjectId(Long hostProjectId) {
        this.hostProjectId = hostProjectId == null ? 0 : hostProjectId;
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

    public void setTaskId(Long taskId) {
        this.taskId = taskId == null ? 0 : taskId;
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

    @Override
    public String toString() {
        return "StgProject{" +
                "projectId=" + projectId +
                ", project='" + project + '\'' +
                ", projectDesc='" + projectDesc + '\'' +
                ", hostProjectId=" + hostProjectId +
                ", taskId=" + taskId +
                ", taskNumber='" + taskNumber + '\'' +
                ", taskName='" + taskName + '\'' +
                ", contract='" + contract + '\'' +
                ", priorityRating='" + priorityRating + '\'' +
                ", useProjMrbAppr='" + useProjMrbAppr + '\'' +
                '}';
    }
}