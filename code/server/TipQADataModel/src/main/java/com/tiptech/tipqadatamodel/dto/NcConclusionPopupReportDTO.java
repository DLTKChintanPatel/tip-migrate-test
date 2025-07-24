package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class NcConclusionPopupReportDTO {
    private long ncsn;
    private String businessUnit;
    private String ncLetter;
    private String whoModified;
    private String dateModified;
    private Long revision;
    private String methodCode;
    private String resultCode;
    private String conclusionCode;
    private String remedialActionCode;
    private List<MemoTextForReportDTO> commentsContent;

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getDateModified() {
        return dateModified;
    }

    public void setDateModified(String dateModified) {
        this.dateModified = dateModified;
    }

    public Long getRevision() {
        return revision;
    }

    public void setRevision(Long revision) {
        this.revision = revision;
    }

    public String getMethodCode() {
        return methodCode;
    }

    public void setMethodCode(String methodCode) {
        this.methodCode = methodCode;
    }

    public String getResultCode() {
        return resultCode;
    }

    public void setResultCode(String resultCode) {
        this.resultCode = resultCode;
    }

    public String getConclusionCode() {
        return conclusionCode;
    }

    public void setConclusionCode(String conclusionCode) {
        this.conclusionCode = conclusionCode;
    }

    public String getRemedialActionCode() {
        return remedialActionCode;
    }

    public void setRemedialActionCode(String remedialActionCode) {
        this.remedialActionCode = remedialActionCode;
    }

    public List<MemoTextForReportDTO> getCommentsContent() {
        return commentsContent;
    }

    public void setCommentsContent(List<MemoTextForReportDTO> commentsContent) {
        this.commentsContent = commentsContent;
    }
}