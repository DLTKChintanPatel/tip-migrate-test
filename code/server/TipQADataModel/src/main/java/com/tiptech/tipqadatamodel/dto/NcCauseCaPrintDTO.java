// LINT_TAG B147D7FF0552DB17FF3274CA1152943BB454AB2E4CB990ABCA870C56D2233C5
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class NcCauseCaPrintDTO {
    private String letter;
    private String descriptionText1;
    private String descriptionText2;
    private List<String> attachmentNames1;
    private List<String> attachmentNames2;
    private String loginid;
    private String fullName;
    private String revisedDate;
    private String causeCode;
    private String causeCodeDesc;
    private String caCode;
    private String caCodeDesc;
    private String revision;
    private List<DataSegmentForReportDTO> dataSegmentList;

    private boolean includePopUpInformation;
    private List<NcCaPopupPrintReportDTO> ncCaPopupDataList;
    private List<NcConclusionPopupReportDTO> ncConclusionPopupList;

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public String getDescriptionText1() {
        return descriptionText1;
    }

    public void setDescriptionText1(String descriptionText1) {
        this.descriptionText1 = descriptionText1;
    }

    public String getDescriptionText2() {
        return descriptionText2;
    }

    public void setDescriptionText2(String descriptionText2) {
        this.descriptionText2 = descriptionText2;
    }

    public List<String> getAttachmentNames1() {
        return attachmentNames1;
    }

    public void setAttachmentNames1(List<String> attachmentNames1) {
        this.attachmentNames1 = attachmentNames1;
    }

    public List<String> getAttachmentNames2() {
        return attachmentNames2;
    }

    public void setAttachmentNames2(List<String> attachmentNames2) {
        this.attachmentNames2 = attachmentNames2;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getRevisedDate() {
        return revisedDate;
    }

    public void setRevisedDate(String revisedDate) {
        this.revisedDate = revisedDate;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getCauseCodeDesc() {
        return causeCodeDesc;
    }

    public void setCauseCodeDesc(String causeCodeDesc) {
        this.causeCodeDesc = causeCodeDesc;
    }

    public String getCaCode() {
        return caCode;
    }

    public void setCaCode(String caCode) {
        this.caCode = caCode;
    }

    public String getCaCodeDesc() {
        return caCodeDesc;
    }

    public void setCaCodeDesc(String caCodeDesc) {
        this.caCodeDesc = caCodeDesc;
    }

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }

    public List<DataSegmentForReportDTO> getDataSegmentList() {
        return dataSegmentList;
    }

    public void setDataSegmentList(List<DataSegmentForReportDTO> dataSegmentList) {
        this.dataSegmentList = dataSegmentList;
    }

    public List<NcCaPopupPrintReportDTO> getNcCaPopupDataList() {
        return ncCaPopupDataList;
    }

    public boolean isIncludePopUpInformation() {
        return includePopUpInformation;
    }

    public void setIncludePopUpInformation(boolean includePopUpInformation) {
        this.includePopUpInformation = includePopUpInformation;
    }

    public void setNcCaPopupDataList(List<NcCaPopupPrintReportDTO> ncCaPopupDataList) {
        this.ncCaPopupDataList = ncCaPopupDataList;
    }

    public List<NcConclusionPopupReportDTO> getNcConclusionPopupList() {
        return ncConclusionPopupList;
    }

    public void setNcConclusionPopupList(List<NcConclusionPopupReportDTO> ncConclusionPopupList) {
        this.ncConclusionPopupList = ncConclusionPopupList;
    }
}
