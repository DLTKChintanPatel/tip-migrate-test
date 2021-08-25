// LINT_TAG A0546ED175911DA8D610C339A29C1C2625511C9BF74E5FD5A89FC8DB4EFDCA17
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.NcApprovals;
import com.tiptech.tipqadatamodel.domain.NcTypDefCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypDisCdRel;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.NcTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.NcTypeCcCdRel;
import com.tiptech.tipqadatamodel.domain.NcTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.NcTypeTaskPlanTemplate;

import java.util.List;

public class NcTypeMigrationDTO extends BaseUiLayoutMigrationDTO {
    private NcType ncType;
    private List<NcApprovals> ncApprovalsList;
    private List<NcTypeTaskPlanTemplate> ncTaskPlanTemplateList;
    private List<NcTypeCaTypeRel> ncTypeCaTypeRelList;
    private List<NcTypeRptTypeRel> ncTypeRptTypeRelList;
    private List<NcTypeCcCdRel> ncTypeCcCdRelList;
    private List<NcTypDefCdRel> ncTypDefCdRelList;
    private List<NcTypDisCdRel> ncTypDisCdRelList;
    private String ncTypeCommentText;

    public NcType getNcType() {
        return ncType;
    }

    public void setNcType(NcType ncType) {
        this.ncType = ncType;
    }

    public List<NcApprovals> getNcApprovalsList() {
        return ncApprovalsList;
    }

    public void setNcApprovalsList(List<NcApprovals> ncApprovalsList) {
        this.ncApprovalsList = ncApprovalsList;
    }

    public List<NcTypeTaskPlanTemplate> getNcTaskPlanTemplateList() {
        return ncTaskPlanTemplateList;
    }

    public void setNcTaskPlanTemplateList(List<NcTypeTaskPlanTemplate> ncTaskPlanTemplateList) {
        this.ncTaskPlanTemplateList = ncTaskPlanTemplateList;
    }

    public List<NcTypeCaTypeRel> getNcTypeCaTypeRelList() {
        return ncTypeCaTypeRelList;
    }

    public void setNcTypeCaTypeRelList(List<NcTypeCaTypeRel> ncTypeCaTypeRelList) {
        this.ncTypeCaTypeRelList = ncTypeCaTypeRelList;
    }

    public List<NcTypeRptTypeRel> getNcTypeRptTypeRelList() {
        return ncTypeRptTypeRelList;
    }

    public void setNcTypeRptTypeRelList(List<NcTypeRptTypeRel> ncTypeRptTypeRelList) {
        this.ncTypeRptTypeRelList = ncTypeRptTypeRelList;
    }

    public List<NcTypeCcCdRel> getNcTypeCcCdRelList() {
        return ncTypeCcCdRelList;
    }

    public void setNcTypeCcCdRelList(List<NcTypeCcCdRel> ncTypeCcCdRelList) {
        this.ncTypeCcCdRelList = ncTypeCcCdRelList;
    }

    public List<NcTypDefCdRel> getNcTypDefCdRelList() {
        return ncTypDefCdRelList;
    }

    public void setNcTypDefCdRelList(List<NcTypDefCdRel> ncTypDefCdRelList) {
        this.ncTypDefCdRelList = ncTypDefCdRelList;
    }

    public List<NcTypDisCdRel> getNcTypDisCdRelList() {
        return ncTypDisCdRelList;
    }

    public void setNcTypDisCdRelList(List<NcTypDisCdRel> ncTypDisCdRelList) {
        this.ncTypDisCdRelList = ncTypDisCdRelList;
    }

    public String getNcTypeCommentText() {
        return ncTypeCommentText;
    }

    public void setNcTypeCommentText(String ncTypeCommentText) {
        this.ncTypeCommentText = ncTypeCommentText;
    }
}
