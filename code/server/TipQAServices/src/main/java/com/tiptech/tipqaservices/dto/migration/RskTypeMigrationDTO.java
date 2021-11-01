// LINT_TAG DB2E781ADCD8C523D60371E58B83829CA5E43D74CD12AF7BC697CD0ACAC2F753
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.RskApprovals;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.domain.RskTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.RskTypeRptTypeRel;

import java.util.List;

public class RskTypeMigrationDTO extends BaseUiLayoutMigrationDTO {
    private RskType rskType;
    private List<RskApprovals> rskApprovalsList;
    private List<RskTypeCaTypeRel> rskTypeCaTypeRelList;
    private List<RskTypeRptTypeRel> rskTypeRptTypeRelList;
    private String commentsMtsnText;

    public RskType getRskType() {
        return rskType;
    }

    public void setRskType(RskType rskType) {
        this.rskType = rskType;
    }

    public List<RskApprovals> getRskApprovalsList() {
        return rskApprovalsList;
    }

    public void setRskApprovalsList(List<RskApprovals> rskApprovalsList) {
        this.rskApprovalsList = rskApprovalsList;
    }

    public List<RskTypeCaTypeRel> getRskTypeCaTypeRelList() {
        return rskTypeCaTypeRelList;
    }

    public void setRskTypeCaTypeRelList(List<RskTypeCaTypeRel> rskTypeCaTypeRelList) {
        this.rskTypeCaTypeRelList = rskTypeCaTypeRelList;
    }

    public List<RskTypeRptTypeRel> getRskTypeRptTypeRelList() {
        return rskTypeRptTypeRelList;
    }

    public void setRskTypeRptTypeRelList(List<RskTypeRptTypeRel> rskTypeRptTypeRelList) {
        this.rskTypeRptTypeRelList = rskTypeRptTypeRelList;
    }

    public String getCommentsMtsnText() {
        return commentsMtsnText;
    }

    public void setCommentsMtsnText(String commentsMtsnText) {
        this.commentsMtsnText = commentsMtsnText;
    }
}
