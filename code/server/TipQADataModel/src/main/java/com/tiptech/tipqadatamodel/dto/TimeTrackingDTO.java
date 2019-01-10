// LINT_TAG 2CB7F5397736B6B0DFB0D9BF30FA7DFB732DCA31E352BCBF5B90A0B4425F1954

package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author Anand
 */
public class TimeTrackingDTO {
    
    private Long sn;
    private Date startDateTime;
    private Date endDateTime;
    private String userId;
    private Long duration;
    private String businessUnit;
    private String moduleType;
    private boolean isSave;

    public Long getSn() {
        return sn;
    }

    public void setSn(Long sn) {
        this.sn = sn;
    }
   
    public Date getStartDateTime() {
        return startDateTime;
    }

    public void setStartDateTime(Date startDateTime) {
        this.startDateTime = startDateTime;
    }

    public Date getEndDateTime() {
        return endDateTime;
    }

    public void setEndDateTime(Date endDateTime) {
        this.endDateTime = endDateTime;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public Long getDuration() {
        return duration;
    }

    public void setDuration(Long duration) {
        this.duration = duration;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public boolean isIsSave() {
        return isSave;
    }

    public void setIsSave(boolean isSave) {
        this.isSave = isSave;
    }
    
}
