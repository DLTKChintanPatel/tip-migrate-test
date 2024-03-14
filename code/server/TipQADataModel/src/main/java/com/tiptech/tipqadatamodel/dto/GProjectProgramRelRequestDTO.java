/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author CSD5596
 */
public class  GProjectProgramRelRequestDTO extends BaseDTO{
    
     
     private String project;
     private String programCode;
     private Date dateModified;
     private String whoModified;
     private String businessUnit;
     private String origBusinessUnit;
     private boolean isnew;

    /**
     * @return the project
     */
    public String getProject() {
        return project;
    }

    /**
     * @param project the project to set
     */
    public void setProject(String project) {
        this.project = project;
    }

    /**
     * @return the programCode
     */
    public String getProgramCode() {
        return programCode;
    }

    /**
     * @param programCode the programCode to set
     */
    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    /**
     * @return the dateModified
     */
    public Date getDateModified() {
        return dateModified;
    }

    /**
     * @param dateModified the dateModified to set
     */
    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    /**
     * @return the whoModified
     */
    public String getWhoModified() {
        return whoModified;
    }

    /**
     * @param whoModified the whoModified to set
     */
    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    /**
     * @return the businessUnit
     */
    public String getBusinessUnit() {
        return businessUnit;
    }

    /**
     * @param businessUnit the businessUnit to set
     */
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    /**
     * @return the origBusinessUnit
     */
    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    /**
     * @param origBusinessUnit the origBusinessUnit to set
     */
    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    /**
     * @return the isnew
     */
    public boolean isIsnew() {
        return isnew;
    }

    /**
     * @param isnew the isnew to set
     */
    public void setIsnew(boolean isnew) {
        this.isnew = isnew;
    }

     
    
}
