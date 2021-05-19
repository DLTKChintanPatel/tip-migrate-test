package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

public class SFEDashboardOperatorStatusDTO extends RequestDTO {

    private String loginid;
    private boolean viewSupervised;
    private String businessUnit;

    public SFEDashboardOperatorStatusDTO() {
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public boolean isViewSupervised() {
        return viewSupervised;
    }

    public void setViewSupervised(boolean viewSupervised) {
        this.viewSupervised = viewSupervised;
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
