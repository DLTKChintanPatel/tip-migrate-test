// LINT_TAG CD31D3D96A2F599A50360F230809109E751D0264E6CC560D4BDDA205E4870F1A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiFirstArticle;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleTransact;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RiResultSaveRequestDTO extends RequestDTO {

    private Long risn;
    private String businessUnit;
    private boolean completeInspection;
    private RiRecord riRecord;
    private List<RiTransact> transactList;
    private String inspectorMemoText;
    private boolean inspectorMemoChanged;
    private RiFirstArticle riFirstArticle;
    private String faiScopeMemoText;
    private boolean faiScopeMemoChanged;
    private List<RiFirstArticleTransact> faTransList;

    private List<String> userAcceptedWarnings;
    
    private boolean updatedQtyFromNc;

    private boolean approvalToggle;
    
    // For NC to RI Closing only
    private Boolean userAcceptedAllWarnings;
    private Boolean isFromNC;
    private String editClosedComment;

    private String editClosedComment;

    public String getEditClosedComment() {
        return editClosedComment;
    }

    public void setEditClosedComment(String editClosedComment) {
        this.editClosedComment = editClosedComment;
    }

    public RiResultSaveRequestDTO() {
    }

    public boolean isUpdatedQtyFromNc() {
        return updatedQtyFromNc;
    }

    public void setUpdatedQtyFromNc(boolean updatedQtyFromNc) {
        this.updatedQtyFromNc = updatedQtyFromNc;
    }

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isCompleteInspection() {
        return completeInspection;
    }

    public void setCompleteInspection(boolean completeInspection) {
        this.completeInspection = completeInspection;
    }

    public RiRecord getRiRecord() {
        return riRecord;
    }

    public void setRiRecord(RiRecord riRecord) {
        this.riRecord = riRecord;
    }

    public List<RiTransact> getTransactList() {
        return transactList;
    }

    public void setTransactList(List<RiTransact> transactList) {
        this.transactList = transactList;
    }

    public String getInspectorMemoText() {
        return inspectorMemoText;
    }

    public void setInspectorMemoText(String inspectorMemoText) {
        this.inspectorMemoText = inspectorMemoText;
    }

    public boolean isInspectorMemoChanged() {
        return inspectorMemoChanged;
    }

    public void setInspectorMemoChanged(boolean inspectorMemoChanged) {
        this.inspectorMemoChanged = inspectorMemoChanged;
    }

    public RiFirstArticle getRiFirstArticle() {
        return riFirstArticle;
    }

    public void setRiFirstArticle(RiFirstArticle riFirstArticle) {
        this.riFirstArticle = riFirstArticle;
    }

    public String getFaiScopeMemoText() {
        return faiScopeMemoText;
    }

    public void setFaiScopeMemoText(String faiScopeMemoText) {
        this.faiScopeMemoText = faiScopeMemoText;
    }

    public boolean isFaiScopeMemoChanged() {
        return faiScopeMemoChanged;
    }

    public void setFaiScopeMemoChanged(boolean faiScopeMemoChanged) {
        this.faiScopeMemoChanged = faiScopeMemoChanged;
    }

    public List<RiFirstArticleTransact> getFaTransList() {
        return faTransList;
    }

    public void setFaTransList(List<RiFirstArticleTransact> faTransList) {
        this.faTransList = faTransList;
    }

    public List<String> getUserAcceptedWarnings() {
        return userAcceptedWarnings;
    }

    public void setUserAcceptedWarnings(List<String> userAcceptedWarnings) {
        this.userAcceptedWarnings = userAcceptedWarnings;
    }

    public Boolean getUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(Boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public Boolean getIsFromNC() {
        return isFromNC;
    }

    public void setIsFromNC(Boolean isFromNC) {
        this.isFromNC = isFromNC;
    }

    public boolean isApprovalToggle() {
        return approvalToggle;
    }

    public void setApprovalToggle(boolean approvalToggle) {
        this.approvalToggle = approvalToggle;
    }

    public String getEditClosedComment() { return editClosedComment; }

    public void setEditClosedComment(String editClosedComment) { this.editClosedComment = editClosedComment; }
    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(getBusinessUnit())) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(getBusinessUnit());
        }
        if(getRisn() == null || getRisn() == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(getRisn());
        }
        if(getRiRecord() == null) {
            message = addMessage(message, "\nRI Record : no record sent.");
        }
        return message;
    }
}
