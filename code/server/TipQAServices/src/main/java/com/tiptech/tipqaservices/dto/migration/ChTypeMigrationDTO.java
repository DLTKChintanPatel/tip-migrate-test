// LINT_TAG 33A44A3E18A41C49168CE4A1818CEA441CC01197759F3C25623DC18527C694D9
package com.tiptech.tipqaservices.dto.migration;

import com.tiptech.tipqadatamodel.domain.ChApprovals;
import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.domain.ChTypeCaTypeRel;
import com.tiptech.tipqadatamodel.domain.ChTypeRptTypeRel;
import com.tiptech.tipqadatamodel.domain.ChTypeToCause;
import com.tiptech.tipqadatamodel.domain.ChTypeToComplaint;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductGroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProductSubgroup;
import com.tiptech.tipqadatamodel.domain.ChTypeToProgramCode;
import com.tiptech.tipqadatamodel.domain.ChTypeToSource;

import java.util.List;

public class ChTypeMigrationDTO extends BaseUiLayoutMigrationDTO {
    private ChType chType;
    private List<ChTypeCaTypeRel> chTypeCaTypeRelList;
    private List<ChTypeToCause> chTypeToCauseList;
    private List<ChTypeToSource> chTypeToSourceList;
    private List<ChTypeToComplaint> chTypeToComplaintList;
    private List<ChTypeRptTypeRel> chTypeRptTypeRelList;
    private List<ChTypeToProductGroup> chTypeToProductGroupList;
    private List<ChTypeToProductSubgroup> chTypeToProductSubgroupList;
    private List<ChTypeToProgramCode> chTypeToProgramCodeList;
    private List<ChApprovals> chApprovalsList;
    private String chTypeCommentText;

    public ChType getChType() {
        return chType;
    }

    public void setChType(ChType chType) {
        this.chType = chType;
    }

    public List<ChTypeCaTypeRel> getChTypeCaTypeRelList() {
        return chTypeCaTypeRelList;
    }

    public void setChTypeCaTypeRelList(List<ChTypeCaTypeRel> chTypeCaTypeRelList) {
        this.chTypeCaTypeRelList = chTypeCaTypeRelList;
    }

    public List<ChTypeToCause> getChTypeToCauseList() {
        return chTypeToCauseList;
    }

    public void setChTypeToCauseList(List<ChTypeToCause> chTypeToCauseList) {
        this.chTypeToCauseList = chTypeToCauseList;
    }

    public List<ChTypeToSource> getChTypeToSourceList() {
        return chTypeToSourceList;
    }

    public void setChTypeToSourceList(List<ChTypeToSource> chTypeToSourceList) {
        this.chTypeToSourceList = chTypeToSourceList;
    }

    public List<ChTypeToComplaint> getChTypeToComplaintList() {
        return chTypeToComplaintList;
    }

    public void setChTypeToComplaintList(List<ChTypeToComplaint> chTypeToComplaintList) {
        this.chTypeToComplaintList = chTypeToComplaintList;
    }

    public List<ChTypeRptTypeRel> getChTypeRptTypeRelList() {
        return chTypeRptTypeRelList;
    }

    public void setChTypeRptTypeRelList(List<ChTypeRptTypeRel> chTypeRptTypeRelList) {
        this.chTypeRptTypeRelList = chTypeRptTypeRelList;
    }

    public List<ChTypeToProductGroup> getChTypeToProductGroupList() {
        return chTypeToProductGroupList;
    }

    public void setChTypeToProductGroupList(List<ChTypeToProductGroup> chTypeToProductGroupList) {
        this.chTypeToProductGroupList = chTypeToProductGroupList;
    }

    public List<ChTypeToProductSubgroup> getChTypeToProductSubgroupList() {
        return chTypeToProductSubgroupList;
    }

    public void setChTypeToProductSubgroupList(List<ChTypeToProductSubgroup> chTypeToProductSubgroupList) {
        this.chTypeToProductSubgroupList = chTypeToProductSubgroupList;
    }

    public List<ChTypeToProgramCode> getChTypeToProgramCodeList() {
        return chTypeToProgramCodeList;
    }

    public void setChTypeToProgramCodeList(List<ChTypeToProgramCode> chTypeToProgramCodeList) {
        this.chTypeToProgramCodeList = chTypeToProgramCodeList;
    }

    public List<ChApprovals> getChApprovalsList() {
        return chApprovalsList;
    }

    public void setChApprovalsList(List<ChApprovals> chApprovalsList) {
        this.chApprovalsList = chApprovalsList;
    }

    public String getChTypeCommentText() {
        return chTypeCommentText;
    }

    public void setChTypeCommentText(String chTypeCommentText) {
        this.chTypeCommentText = chTypeCommentText;
    }
}
