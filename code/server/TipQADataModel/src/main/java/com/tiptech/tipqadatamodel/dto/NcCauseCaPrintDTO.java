// LINT_TAG B147D7FF0552DB17FF3274CA1152943BB454AB2E4CB990ABCA870C56D2233C5
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcCustInterfacePopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop1;
import com.tiptech.tipqadatamodel.domain.NcGenericPop13;
import com.tiptech.tipqadatamodel.domain.NcGenericPop6;

import com.tiptech.tipqadatamodel.domain.NcMarineLocationPopup;

import java.util.List;

public class NcCauseCaPrintDTO {
    private String letter;
    private List<MemoTextForReportDTO> causeDescriptionContent;
    private List<MemoTextForReportDTO> correctiveActionDescriptionContent;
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
    private Long popupId;
    private boolean includePopUpInformation;
    private List<NcMarineLocationPopup> ncMarineLocationPopupList;
    private List<NcCaPopupPrintReportDTO> ncCaPopupDataList;
    private List<NcConclusionPopupReportDTO> ncConclusionPopupList;
    private List<NcGenericPop6> ncGenericPop6List;
    private List<NcGenericPop5ReportDTO> ncGenericPop5ReportDTOList;
    private List<NcGenPop1PrintReportDTO> ncGenPopup1List;
    private List<NcGenericPop13> ncGenericPop13List;
    private List<NcCustInterfacePopup> ncCustInterfacePopupList;
    private List<NcCustInterfacePopup2ReportDTO> ncCustInterfacePopup2List;
    private List<NcGenericPop1> ncGenericPop4List; /// Application uses NC_GENERIC_POP1 table for NC Generic Popup 4

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public List<MemoTextForReportDTO> getCauseDescriptionContent() {
        return causeDescriptionContent;
    }

    public void setCauseDescriptionContent(List<MemoTextForReportDTO> causeDescriptionContent) {
        this.causeDescriptionContent = causeDescriptionContent;
    }

    public List<MemoTextForReportDTO> getCorrectiveActionDescriptionContent() {
        return correctiveActionDescriptionContent;
    }

    public void setCorrectiveActionDescriptionContent(List<MemoTextForReportDTO> correctiveActionDescriptionContent) {
        this.correctiveActionDescriptionContent = correctiveActionDescriptionContent;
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

    public boolean isIncludePopUpInformation() {
        return includePopUpInformation;
    }

    public void setIncludePopUpInformation(boolean includePopUpInformation) {
        this.includePopUpInformation = includePopUpInformation;
    }

    public List<NcCaPopupPrintReportDTO> getNcCaPopupDataList() {
        return ncCaPopupDataList;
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

    public List<NcGenericPop6> getNcGenericPop6List() {
        return ncGenericPop6List;
    }

    public void setNcGenericPop6List(List<NcGenericPop6> ncGenericPop6List) {
        this.ncGenericPop6List = ncGenericPop6List;
    }

    public List<NcMarineLocationPopup> getNcMarineLocationPopupList() {
        return ncMarineLocationPopupList;
    }

    public void setNcMarineLocationPopupList(List<NcMarineLocationPopup> ncMarineLocationPopupList) {
        this.ncMarineLocationPopupList = ncMarineLocationPopupList;
    }

    public Long getPopupId() {
        return popupId;
    }

    public void setPopupId(Long popupId) {
        this.popupId = popupId;
    }

    public List<NcGenPop1PrintReportDTO> getNcGenPopup1List() {
        return ncGenPopup1List;
    }

    public void setNcGenPopup1List(List<NcGenPop1PrintReportDTO> ncGenPopup1List) {
        this.ncGenPopup1List = ncGenPopup1List;
    }

    public List<NcGenericPop5ReportDTO> getNcGenericPop5ReportDTOList() {
        return ncGenericPop5ReportDTOList;
    }

    public void setNcGenericPop5ReportDTOList(List<NcGenericPop5ReportDTO> ncGenericPop5ReportDTOList) {
        this.ncGenericPop5ReportDTOList = ncGenericPop5ReportDTOList;
    }

    public List<NcGenericPop13> getNcGenericPop13List() {
        return ncGenericPop13List;
    }

    public void setNcGenericPop13List(List<NcGenericPop13> ncGenericPop13List) {
        this.ncGenericPop13List = ncGenericPop13List;
    }

    public List<NcCustInterfacePopup> getNcCustInterfacePopupList() {
        return ncCustInterfacePopupList;
    }

    public void setNcCustInterfacePopupList(List<NcCustInterfacePopup> ncCustInterfacePopupList) {
        this.ncCustInterfacePopupList = ncCustInterfacePopupList;
    }


    public List<NcCustInterfacePopup2ReportDTO> getNcCustInterfacePopup2List() {
        return ncCustInterfacePopup2List;
    }

    public void setNcCustInterfacePopup2List(List<NcCustInterfacePopup2ReportDTO> ncCustInterfacePopup2List) {
        this.ncCustInterfacePopup2List = ncCustInterfacePopup2List;
    }

    public List<NcGenericPop1> getNcGenericPop4List() {
        return ncGenericPop4List;
    }

    public void setNcGenericPop4List(List<NcGenericPop1> ncGenericPop4List) {
        this.ncGenericPop4List = ncGenericPop4List;
    }
}
