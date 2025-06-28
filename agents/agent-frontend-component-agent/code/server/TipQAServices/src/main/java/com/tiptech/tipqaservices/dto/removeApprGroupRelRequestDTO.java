// LINT_TAG DBC1FED4F464FF673980A07D14C1978A89E251279D02C2CC7C61D6D76E5B53B2
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class removeApprGroupRelRequestDTO extends RequestDTO {
    private String approvalGroup;
    private String appliesToModule;
    private String businessUnit;
    private String loginid;
    
    public removeApprGroupRelRequestDTO() {}

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getAppliesToModule() {
        return appliesToModule;
    }

    public void setAppliesToModule(String appliesToModule) {
        this.appliesToModule = appliesToModule;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }
    
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(approvalGroup)) {
            message = addMessage(message, "\nApproval Group : ");
            message.append(approvalGroup);
        }
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        if(StringUtils.isEmpty(appliesToModule)) {
            message = addMessage(message, "\nApplies to Module : ");
            message.append(appliesToModule);
        }
        if(StringUtils.isEmpty(loginid)) {
            message = addMessage(message, "\nLogin Id : ");
            message.append(loginid);
        }
        return message;
    }
    
}
