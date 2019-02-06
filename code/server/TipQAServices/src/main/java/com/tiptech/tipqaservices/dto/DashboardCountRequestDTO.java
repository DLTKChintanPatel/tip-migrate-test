// LINT_TAG CA07772136D987A333EC5335143029561ACCDCB3F5E06BAF9E27C8C01591D079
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
