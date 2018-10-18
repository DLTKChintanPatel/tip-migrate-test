// LINT_TAG 67D5181406142F4C183C405B9A6D0BFB05CB506A9EDFB8F8BF06201A855F8BA4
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
