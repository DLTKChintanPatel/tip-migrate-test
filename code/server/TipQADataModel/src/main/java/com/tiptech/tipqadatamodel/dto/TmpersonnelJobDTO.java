
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author Anand
 */
public class TmpersonnelJobDTO {
    
    //Tm Job Code
    private long tmJobCodePk;
    private String jobCode;
    private String businessUnit;
    private String jobCodeDesc;
    @JsonProperty("RStatus")
    private String RStatus;
    //TmPersonnelBumJob
    private long tmPersonnelBumJobPk;
    private long pisn;
    private String origBusinessUnit;

    public long getTmJobCodePk() {
        return tmJobCodePk;
    }

    public void setTmJobCodePk(long tmJobCodePk) {
        this.tmJobCodePk = tmJobCodePk;
    }

    public String getJobCode() {
        return jobCode;
    }

    public void setJobCode(String jobCode) {
        this.jobCode = jobCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getJobCodeDesc() {
        return jobCodeDesc;
    }

    public void setJobCodeDesc(String jobCodeDesc) {
        this.jobCodeDesc = jobCodeDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public long getTmPersonnelBumJobPk() {
        return tmPersonnelBumJobPk;
    }

    public void setTmPersonnelBumJobPk(long tmPersonnelBumJobPk) {
        this.tmPersonnelBumJobPk = tmPersonnelBumJobPk;
    }

    public long getPisn() {
        return pisn;
    }

    public void setPisn(long pisn) {
        this.pisn = pisn;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
    
    
}
