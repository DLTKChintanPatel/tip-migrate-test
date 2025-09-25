// LINT_TAG B7FA0970C18855A172D42252294E4F252AAD1671F0049ACBA26FCFC849CF312
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NcCustInterfacePopup;
import com.tiptech.tipqadatamodel.domain.NcDeviceHistoryPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop10;
import com.tiptech.tipqadatamodel.domain.NcGenericPop13;
import com.tiptech.tipqadatamodel.domain.NcGenericPop6;
import com.tiptech.tipqadatamodel.domain.NcGenericPop8;
import com.tiptech.tipqadatamodel.domain.NcMarineLocationPopup;
import com.tiptech.tipqadatamodel.domain.NcPopup;
import com.tiptech.tipqadatamodel.domain.NcWorkCenterPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop7;

import java.util.List;

public class NcCreatePreDispPrintDTO {
    private String letter;
    private List<SubassyComponentPartInfoDTO> subassyInfo;
    private List<MemoTextForReportDTO> ncDescriptionContent;
    private List<MemoTextForReportDTO> investigationContent;
    private List<String> attachmentNames1;
    private List<String> attachmentNames2;
    private String traceableItems;
    private String quantity;
    private String loginid;
    private String fullName;
    private String revisedDate;
    private String defectCode;
    private String defectCodeDesc;
    private String defectQty;
    private String disposition;
    private String dispositionDesc;
    private String causeCode;
    private String causeCodeDesc;
    private String processCode;
    private String processCodeDesc;
    private String revision;
    private String canumber;
    private String defectLocation;
    private String parentDocumentModule;
    private String parentDocumentSN;
    private boolean showCauseCode;
    private boolean showPreDisp;
    private List<DataSegmentForReportDTO> dataSegmentList;
    private Long popupId;
    private List<NcPopup> ncPredispPopup2List;
    private List<NcPopup> ncPredispPopup4List;
    private List<NcPopup> ncPredispPopup1List;
    private List<NcGenericPop8> ncPredispPopup7List;
    private List<NcPopup> ncPredispPopup3List;
    private List<NcMarineLocationPopup> ncMarineLocationPopupList;
    private List<NcGenericPop13> ncGenericPop13List;
    private List<NcGenericPop6> ncGenericPop6List;
    private List<NcGenericPop5ReportDTO> ncGenericPop5ReportDTOList;
    private List<NcGenericPop7> ncGenericPop7List;
    private List<NcGenPop1PrintReportDTO> ncGenPopup1List;
    private List<NcGenericPop10> ncPredispPop9List;
    private List<NcCustInterfacePopup> ncCustInterfacePopupList;
    private List<NcCustInterfacePopup2ReportDTO> ncCustInterfacePopup2List;
    private List<NcFailureLevelPopupDTO> ncFailureLevelPopupDTOList;
    private List<NcWorkCenterPopup> ncWorkCenterPopupList;
    private List<NcDeviceHistoryPopup> ncDeviceHistoryPopupList;
    private List<NcGenericPop4DTO> ncGenericPop4List;

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public List<SubassyComponentPartInfoDTO> getSubassyInfo() {
        return subassyInfo;
    }

    public void setSubassyInfo(List<SubassyComponentPartInfoDTO> subassyInfo) {
        this.subassyInfo = subassyInfo;
    }

    public List<MemoTextForReportDTO> getNcDescriptionContent() {
        return ncDescriptionContent;
    }

    public void setNcDescriptionContent(List<MemoTextForReportDTO> ncDescriptionContent) {
        this.ncDescriptionContent = ncDescriptionContent;
    }

    public List<MemoTextForReportDTO> getInvestigationContent() {
        return investigationContent;
    }

    public void setInvestigationContent(List<MemoTextForReportDTO> investigationContent) {
        this.investigationContent = investigationContent;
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

    public String getTraceableItems() {
        return traceableItems;
    }

    public void setTraceableItems(String traceableItems) {
        this.traceableItems = traceableItems;
    }

    public String getQuantity() {
        return quantity;
    }

    public void setQuantity(String quantity) {
        this.quantity = quantity;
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

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getDefectCodeDesc() {
        return defectCodeDesc;
    }

    public void setDefectCodeDesc(String defectCodeDesc) {
        this.defectCodeDesc = defectCodeDesc;
    }

    public String getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(String defectQty) {
        this.defectQty = defectQty;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public String getDispositionDesc() {
        return dispositionDesc;
    }

    public void setDispositionDesc(String dispositionDesc) {
        this.dispositionDesc = dispositionDesc;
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

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getProcessCodeDesc() {
        return processCodeDesc;
    }

    public void setProcessCodeDesc(String processCodeDesc) {
        this.processCodeDesc = processCodeDesc;
    }

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getParentDocumentModule() {
        return parentDocumentModule;
    }

    public void setParentDocumentModule(String parentDocumentModule) {
        this.parentDocumentModule = parentDocumentModule;
    }

    public String getParentDocumentSN() {
        return parentDocumentSN;
    }

    public void setParentDocumentSN(String parentDocumentSN) {
        this.parentDocumentSN = parentDocumentSN;
    }

    public List<DataSegmentForReportDTO> getDataSegmentList() {
        return dataSegmentList;
    }

    public void setDataSegmentList(List<DataSegmentForReportDTO> dataSegmentList) {
        this.dataSegmentList = dataSegmentList;
    }

    public boolean isShowCauseCode() {
        return showCauseCode;
    }

    public void setShowCauseCode(boolean showCauseCode) {
        this.showCauseCode = showCauseCode;
    }

    public boolean isShowPreDisp() {
        return showPreDisp;
    }

    public void setShowPreDisp(boolean showPreDisp) {
        this.showPreDisp = showPreDisp;
    }

    public List<NcPopup> getNcPredispPopup2List() {
        return ncPredispPopup2List;
    }

    public void setNcPredispPopup2List(List<NcPopup> ncPredispPopup2List) {
        this.ncPredispPopup2List = ncPredispPopup2List;
    }

    public List<NcPopup> getNcPredispPopup4List() {
        return ncPredispPopup4List;
    }

    public void setNcPredispPopup4List(List<NcPopup> ncPredispPopup4List) {
        this.ncPredispPopup4List = ncPredispPopup4List;
    }

    public List<NcPopup> getNcPredispPopup1List() {
        return ncPredispPopup1List;
    }

    public void setNcPredispPopup1List(List<NcPopup> ncPredispPopup1List) {
        this.ncPredispPopup1List = ncPredispPopup1List;
    }

    public List<NcGenericPop8> getNcPredispPopup7List() {
        return ncPredispPopup7List;
    }

    public void setNcPredispPopup7List(List<NcGenericPop8> ncPredispPopup7List) {
        this.ncPredispPopup7List = ncPredispPopup7List;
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

    public List<NcPopup> getNcPredispPopup3List() {
        return ncPredispPopup3List;
    }

    public void setNcPredispPopup3List(List<NcPopup> ncPredispPopup3List) {
        this.ncPredispPopup3List = ncPredispPopup3List;
    }
    public List<NcGenericPop6> getNcGenericPop6List() {
        return ncGenericPop6List;
    }
    public void setNcGenericPop6List(List<NcGenericPop6> ncGenericPop6List) {
        this.ncGenericPop6List = ncGenericPop6List;
    }

    public List<NcGenPop1PrintReportDTO> getNcGenPopup1List() {
        return ncGenPopup1List;
    }

    public void setNcGenPopup1List(List<NcGenPop1PrintReportDTO> ncGenPopup1List) {
        this.ncGenPopup1List = ncGenPopup1List;
    }

    public List<NcGenericPop10> getNcPredispPop9List() {
        return ncPredispPop9List;
    }

    public void setNcPredispPop9List(List<NcGenericPop10> ncPredispPop9List) {
        this.ncPredispPop9List = ncPredispPop9List;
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

    public List<NcWorkCenterPopup> getNcWorkCenterPopupList() {
        return ncWorkCenterPopupList;
    }

    public void setNcWorkCenterPopupList(List<NcWorkCenterPopup> ncWorkCenterPopupList) {
        this.ncWorkCenterPopupList = ncWorkCenterPopupList;
    }

    public List<NcGenericPop7> getNcGenericPop7List() {
        return ncGenericPop7List;
    }

    public void setNcGenericPop7List(List<NcGenericPop7> ncGenericPop7List) {
        this.ncGenericPop7List = ncGenericPop7List;
    }

    public List<NcFailureLevelPopupDTO> getNcFailureLevelPopupDTOList() {
        return ncFailureLevelPopupDTOList;
    }

    public void setNcFailureLevelPopupDTOList(List<NcFailureLevelPopupDTO> ncFailureLevelPopupDTOList) {
        this.ncFailureLevelPopupDTOList = ncFailureLevelPopupDTOList;
    }

    public List<NcDeviceHistoryPopup> getNcDeviceHistoryPopupList() {
        return ncDeviceHistoryPopupList;
    }

    public void setNcDeviceHistoryPopupList(List<NcDeviceHistoryPopup> ncDeviceHistoryPopupList) {
        this.ncDeviceHistoryPopupList = ncDeviceHistoryPopupList;
    }

    public List<NcGenericPop4DTO> getNcGenericPop4List() {
        return ncGenericPop4List;
    }

    public void setNcGenericPop4List(List<NcGenericPop4DTO> ncGenericPop4List) {
        this.ncGenericPop4List = ncGenericPop4List;
    }
}
