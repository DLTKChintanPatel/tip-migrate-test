// LINT_TAG 4049F7D2ACF7C56005575DC4F784EE985BD2B48406FEB989EEA94C7A811D4773
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

public class ProjectAccessLoginIdDTO {
    private long gProjectIdRelPk;
    private String project;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String contract;
    private String priorityRating;
    private String rStatus;

    public ProjectAccessLoginIdDTO(Object[] row) {
        this.gProjectIdRelPk = ((BigDecimal) row[0]).longValue();
        this.project = (String) row[1];
        this.contract = (String) row[2];
        this.whoModified = (String) row[3];
        this.dateModified = (Date) row[4];
        this.priorityRating = (String) row[5];
        this.rStatus = (String) row[6];
    }

    public long getgProjectIdRelPk() {
        return gProjectIdRelPk;
    }

    public void setgProjectIdRelPk(long gProjectIdRelPk) {
        this.gProjectIdRelPk = gProjectIdRelPk;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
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

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }
}
