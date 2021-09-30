// LINT_TAG F4574A94C7E41325CFB1AEA661244EBE1B662DBF5C50D60F400C26855622230F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmAppr;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CmApprovalsCreateOrUpdateRequestDTO extends BaseRequestDTO {
    private CmAppr cmAppr;
    private String reassignTo;
    private List<CmAppr> existingCmApprList;

    public CmAppr getCmAppr() {
        return cmAppr;
    }

    public void setCmAppr(CmAppr cmAppr) {
        this.cmAppr = cmAppr;
    }

    public String getReassignTo() {
        return reassignTo;
    }

    public void setReassignTo(String reassignTo) {
        this.reassignTo = reassignTo;
    }

    public List<CmAppr> getExistingCmApprList() {
        return existingCmApprList;
    }

    public void setExistingCmApprList(List<CmAppr> existingCmApprList) {
        this.existingCmApprList = existingCmApprList;
    }

}
