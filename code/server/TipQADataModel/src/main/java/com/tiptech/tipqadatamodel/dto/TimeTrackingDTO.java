// LINT_TAG CAD4AD040A563E1F3CAA2E4F2F6451CB983F296A077300672793CCF8A74EF9A9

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
