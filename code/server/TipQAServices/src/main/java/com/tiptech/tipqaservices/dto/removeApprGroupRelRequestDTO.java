// LINT_TAG BC5FF302006DC562102E779F99EF44D8167B9FE5B0F6A0B30A996B03F9A97347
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
