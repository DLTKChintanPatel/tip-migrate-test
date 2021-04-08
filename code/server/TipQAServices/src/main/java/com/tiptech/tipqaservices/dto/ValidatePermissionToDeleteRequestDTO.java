// LINT_TAG 7B8577B5870F244C6B0D830A9281ABE0EC60DDF58C821AD4129ADE072C6F747B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

import java.util.List;

public class ValidatePermissionToDeleteRequestDTO extends BaseRequestDTO{
    private String loginId;
    private EnumTypes.MODULE_NAME moduleName;
    private String validApprovalGroup;
    private List<String> planningApprovalRelationList;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public EnumTypes.MODULE_NAME getModuleName() {
        return moduleName;
    }

    public void setModuleName(EnumTypes.MODULE_NAME moduleName) {
        this.moduleName = moduleName;
    }

    public String getValidApprovalGroup() {
        return validApprovalGroup;
    }

    public void setValidApprovalGroup(String validApprovalGroup) {
        this.validApprovalGroup = validApprovalGroup;
    }

    public List<String> getPlanningApprovalRelationList() {
        return planningApprovalRelationList;
    }

    public void setPlanningApprovalRelationList(List<String> planningApprovalRelationList) {
        this.planningApprovalRelationList = planningApprovalRelationList;
    }
}
