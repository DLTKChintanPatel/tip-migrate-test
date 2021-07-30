// LINT_TAG 412CE499FDAFA11BBC2098BF64907564A8707525A3A5FCCF0A595F7F20606190
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

public class SFEDashboardOperatorRequestDTO extends RequestDTO {

    private String loginid;
    private String businessUnit;
    private String interval;

    public SFEDashboardOperatorRequestDTO() {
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
