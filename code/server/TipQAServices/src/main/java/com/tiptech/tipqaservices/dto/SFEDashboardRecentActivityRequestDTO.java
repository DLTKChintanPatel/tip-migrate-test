// LINT_TAG 45E3B89CA198293FDF948D5D92417F95280FF5E975B3F7F1D861F6A84688EE53
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

public class SFEDashboardRecentActivityRequestDTO extends RequestDTO {

    private String loginid;
    private String businessUnit;
    private String interval;

    public SFEDashboardRecentActivityRequestDTO() {
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getInterval() {
        return interval;
    }

    public void setInterval(String interval) {
        this.interval = interval;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(loginid)) {
            message = addMessage(message, "\nUser Id : ");
            message.append(loginid);
        }
        return message;
    }

}
