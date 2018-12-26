// LINT_TAG F25C488E57BF419EED82A1A2F5D7E5D2C03FD4010A0C4D57A576B5B6E949F5D5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiFirstArticle;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleTransact;
import com.tiptech.tipqadatamodel.domain.RiRecord;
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
    private RiRecord riRecord;
    private String inspectorMemoText;
    private boolean inspectorMemoChanged;
    private RiFirstArticle riFirstArticle;
    private String faiScopeMemoText;
    private boolean faiScopeMemoChanged;
    private List<RiFirstArticleTransact> faTransList;

    private List<String> userAcceptedWarnings;

    public RiResultSaveRequestDTO() {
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

    public RiRecord getRiRecord() {
        return riRecord;
    }

    public void setRiRecord(RiRecord riRecord) {
        this.riRecord = riRecord;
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
