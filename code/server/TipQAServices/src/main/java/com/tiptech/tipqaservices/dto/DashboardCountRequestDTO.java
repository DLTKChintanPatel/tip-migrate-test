// LINT_TAG 508E3F1C5A2F7F464A3614D5916399229115BC390DF5B3B84BA7BA993BEC2721
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class DashboardCountRequestDTO extends RequestDTO {

    private String loginid;
    private boolean viewSupervised;
    private String businessUnit;

    public DashboardCountRequestDTO() {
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
