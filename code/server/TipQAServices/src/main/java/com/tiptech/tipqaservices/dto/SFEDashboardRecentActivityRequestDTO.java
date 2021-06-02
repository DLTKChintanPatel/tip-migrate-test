package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

public class SFEDashboardRecentActivityRequestDTO extends RequestDTO {

    private String loginid;

    private String businessUnit;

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
