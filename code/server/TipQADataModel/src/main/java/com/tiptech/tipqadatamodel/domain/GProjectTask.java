// LINT_TAG 3967897E48B71BCE0D839822DD3E72AD79EC1D51EA9111694DE3A070DFD3D9CF
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class GProjectTask extends StgMasterBase {
    
    private long gProjectTaskPK;
    private String project;
    private long taskId;
    private String taskNumber;
    private String taskName;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private long projectId;


    public GProjectTask(long gProjectTaskPK, String project, long taskId, String taskNumber, String taskName, String whoModified, Date dateModified, String businessUnit, String rStatus, long projectId) {
        this.gProjectTaskPK = gProjectTaskPK;
        this.project = project;
        this.taskId = taskId;
        this.taskNumber = taskNumber;
        this.taskName = taskName;
        this.whoModified = whoModified;
        this.dateModified = dateModified;
        this.projectId = projectId;
        
        super.setBusinessUnit(businessUnit);
        super.setrStatus(rStatus);
    }
    
    public GProjectTask(){
        super();
    }
    
    
    public long getgProjectTaskPK() {
        return gProjectTaskPK;
    }

    public void setgProjectTaskPK(long gProjectTaskPK) {
        this.gProjectTaskPK = gProjectTaskPK;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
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
    
    public long getProjectId() {
        return projectId;
    }

    public void setProjectId(long projectId) {
        this.projectId = projectId;
    }
}
