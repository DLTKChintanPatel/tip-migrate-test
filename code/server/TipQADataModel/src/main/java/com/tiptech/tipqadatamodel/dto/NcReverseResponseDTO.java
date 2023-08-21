// LINT_TAG 62159ECC33185569937F64F6A6C497637A99047F89CB1781530289F9F47925EE
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.domain.NcApprovals;

import java.util.List;

public class NcReverseResponseDTO extends BaseDTO {
    private List<GApprGroupsToLoginRel> loginIdList;

    private Boolean isCreateApprovalGroup;
    private List<NcApprovals> approvalGroups;

    private Boolean conditionalGroupReqsMet;



    public NcReverseResponseDTO() {
    }

    public List<GApprGroupsToLoginRel> getLoginIdList() {
        return loginIdList;
    }

    public void setLoginIdList(List<GApprGroupsToLoginRel> loginIdList) {
        this.loginIdList = loginIdList;
    }

    public Boolean getCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setCreateApprovalGroup(Boolean createApprovalGroup) {
        isCreateApprovalGroup = createApprovalGroup;
    }

    public Boolean getConditionalGroupReqsMet() {
        return conditionalGroupReqsMet;
    }

    public void setConditionalGroupReqsMet(Boolean conditionalGroupReqsMet) {
        this.conditionalGroupReqsMet = conditionalGroupReqsMet;
    }

    public List<NcApprovals> getApprovalGroups() {
        return approvalGroups;
    }

    public void setApprovalGroups(List<NcApprovals> approvalGroups) {
        this.approvalGroups = approvalGroups;
    }
}
