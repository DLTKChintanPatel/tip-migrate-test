// LINT_TAG FD1571DE6486246880C3E993699128089FCBA5447A4E92E9D563A41F897B3FC9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.ArrayList;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class ApprGroupsRelUpdateRequestDTO extends RequestDTO {
    private String approvalGroup;
    private String businessUnit;
    private String appliesToModule;
    private List<GApprGroupsToLoginRel> relations;
    
    public ApprGroupsRelUpdateRequestDTO() {
        this.relations = new ArrayList<>();
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToModule() {
        return appliesToModule;
    }

    public void setAppliesToModule(String appliesToModule) {
        this.appliesToModule = appliesToModule;
    }

    public List<GApprGroupsToLoginRel> getRelations() {
        return relations;
    }

    public void setRelations(List<GApprGroupsToLoginRel> relations) {
        this.relations = relations;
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
        if( relations.isEmpty() || StringUtils.isEmpty(relations.get(0).getLoginid())) {
            message = addMessage(message, "\nLogin Id : null");
        }
        return message;
    }
}
