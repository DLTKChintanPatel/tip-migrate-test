// LINT_TAG 93CF757396BFAEE31AF93EE61875588D9C2D9CC7F1F829D3B77CBF8888650623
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
