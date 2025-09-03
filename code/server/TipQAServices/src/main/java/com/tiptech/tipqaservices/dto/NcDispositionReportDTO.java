// LINT_TAG 1DF5E52EB002BC0E717A05DEEF09111C1B32540077B252916B1F7F5D23711594
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.NcCustInterfacePopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop1;
import com.tiptech.tipqadatamodel.domain.NcGenericPop7;
import com.tiptech.tipqadatamodel.domain.NcDisPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop10;
import com.tiptech.tipqadatamodel.domain.NcGenericPop13;
import com.tiptech.tipqadatamodel.domain.NcPdPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop6;
import com.tiptech.tipqadatamodel.domain.NcMarineLocationPopup;
import com.tiptech.tipqadatamodel.domain.NcWorkCenterPopup;
import com.tiptech.tipqadatamodel.dto.DataSegmentForReportDTO;
import com.tiptech.tipqadatamodel.dto.NcConclusionPopupReportDTO;
import com.tiptech.tipqadatamodel.dto.NcCustInterfacePopup2ReportDTO;
import com.tiptech.tipqadatamodel.dto.NcDisPopupPrintReportDTO;
import com.tiptech.tipqadatamodel.dto.NcFailureLevelPopupDTO;
import com.tiptech.tipqadatamodel.dto.NcGenPop1PrintReportDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.NcGenericPop5ReportDTO;
import com.tiptech.tipqadatamodel.dto.SubassyComponentPartInfoDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.List;
import java.util.Date;


public class NcDispositionReportDTO {
    private String letter;
    private BigDecimal quantity;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRev;
    private String dispositionCode;
    private String causeCode;
    private String revisedBy;
    private String routeCode;
    private String detailTaskPlan;
    private String subTierSupplier;
    private long revision;
    private BigDecimal costOfQuality;
    private String investigation;
    private List<MemoTextForReportDTO> investigationContent;
    private String investigationAttachment;
    private String dispInst;
    private List<MemoTextForReportDTO> dispositionInstructionContent;
    private String attachment;
    private String traceableItemsAlloc;
    private String dispositionDesc;
    private String causeCodeDesc;
    private Long popupId;
    private List<SubassyComponentPartInfoDTO> ncSubAssayList;
    private List<DataSegmentForReportDTO> dataSegmentList;
    private List<NcDisPopupPrintReportDTO> ncDisPopupDataList;
    private List<NcConclusionPopupReportDTO> ncConclusionPopupList;
    private List<NcGenericPop6> ncGenericPop6List;
    private List<NcMarineLocationPopup> ncMarineLocationPopupList;
    private List<NcPdPopup> ncPdPopupList;
    private List<NcGenPop1PrintReportDTO> ncGenPopup1List;
    private List<NcGenericPop5ReportDTO> ncGenericPop5ReportDTOList;
    private List<NcCustInterfacePopup>  ncCustInterfacePopupList;
    private List<NcCustInterfacePopup2ReportDTO> ncCustInterfacePopup2List;
    private List<NcGenericPop7> ncGenericPop7List;
    private List<NcWorkCenterPopup> ncWorkCenterPopupList;
    private List<NcGenericPop1> ncGenericPop4List; /// Application uses NC_GENERIC_POP1 table for NC Generic Popup 4

    //Nc Cost Popup
    private BigDecimal shopTime;
    private BigDecimal engMfg;
    private BigDecimal engQe;
    private BigDecimal engDesign;
    private BigDecimal qaQcOpenRinr;
    private BigDecimal qaQcCloseRinr;
    private BigDecimal qaQcInsp;
    private BigDecimal qaQcVendorQa;
    private BigDecimal shipRecTime;
    private BigDecimal purchTime;
    private BigDecimal accountingTime;
    private BigDecimal scrapRejectUnitCost;
    private BigDecimal scrapRejectTotalUnits;
    private String scrapRejectDisp;
    private BigDecimal scrapRejectTotalCost;
    private BigDecimal otherMaterialCost;
    private boolean includePopUpInformation;
    private boolean showCauseCode;
    private boolean showDisp;
    private List<NcGenericPop10> ncPredispPop9List;
    List<NcFailureLevelPopupDTO> ncFailureLevelPopupDTOList;

    private List<NcGenericPop13> ncGenericPop13List;

    public List<SubassyComponentPartInfoDTO> getNcSubAssayList() {
        return ncSubAssayList;
    }

    public void setNcSubAssayList(List<SubassyComponentPartInfoDTO> ncSubAssayList) {
        this.ncSubAssayList = ncSubAssayList;
    }

    
    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public Date getDateRev() {
        return dateRev;
    }

    public void setDateRev(Date dateRev) {
        this.dateRev = dateRev;
    }

    public String getDispositionCode() {
        return dispositionCode;
    }

    public void setDispositionCode(String dispositionCode) {
        this.dispositionCode = dispositionCode;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getDetailTaskPlan() {
        return detailTaskPlan;
    }

    public void setDetailTaskPlan(String detailTaskPlan) {
        this.detailTaskPlan = detailTaskPlan;
    }

    public String getSubTierSupplier() {
        return subTierSupplier;
    }

    public void setSubTierSupplier(String subTierSupplier) {
        this.subTierSupplier = subTierSupplier;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }
    public String getDispInst() {
        return dispInst;
    }

    public void setDispInst(String dispInst) {
        this.dispInst = dispInst;
    }

    public List<MemoTextForReportDTO> getDispositionInstructionContent() {
        return dispositionInstructionContent;
    }

    public void setDispositionInstructionContent(List<MemoTextForReportDTO> dispositionInstructionContent) {
        this.dispositionInstructionContent = dispositionInstructionContent;
    }

    public String getAttachment() {
        return attachment;
    }

    public void setAttachment(String attachment) {
        this.attachment = attachment;
    }

    public String getTraceableItemsAlloc() {
        return traceableItemsAlloc;
    }

    public void setTraceableItemsAlloc(String traceableItemsAlloc) {
        this.traceableItemsAlloc = traceableItemsAlloc;
    }
     public String getInvestigation() {
        return investigation;
    }

    public void setInvestigation(String investigation) {
        this.investigation = investigation;
    }

    public List<MemoTextForReportDTO> getInvestigationContent() {
        return investigationContent;
    }

    public void setInvestigationContent(List<MemoTextForReportDTO> investigationContent) {
        this.investigationContent = investigationContent;
    }

    public String getInvestigationAttachment() {
        return investigationAttachment;
    }

    public void setInvestigationAttachment(String investigationAttachment) {
        this.investigationAttachment = investigationAttachment;
    }

    public BigDecimal getCostOfQuality() {
        return costOfQuality;
    }

    public void setCostOfQuality(BigDecimal costOfQuality) {
        this.costOfQuality = costOfQuality;
    }

    public List<DataSegmentForReportDTO> getDataSegmentList() {
        return dataSegmentList;
    }

    public void setDataSegmentList(List<DataSegmentForReportDTO> dataSegmentList) {
        this.dataSegmentList = dataSegmentList;
    }

    public String getDispositionDesc() {
        return dispositionDesc;
    }

    public void setDispositionDesc(String dispositionDesc) {
        this.dispositionDesc = dispositionDesc;
    }

    public String getCauseCodeDesc() {
        return causeCodeDesc;
    }

    public void setCauseCodeDesc(String causeCodeDesc) {
        this.causeCodeDesc = causeCodeDesc;
    }

    public BigDecimal getShopTime() {
        return shopTime;
    }

    public void setShopTime(BigDecimal shopTime) {
        this.shopTime = shopTime;
    }

    public BigDecimal getEngMfg() {
        return engMfg;
    }

    public void setEngMfg(BigDecimal engMfg) {
        this.engMfg = engMfg;
    }

    public BigDecimal getEngQe() {
        return engQe;
    }

    public void setEngQe(BigDecimal engQe) {
        this.engQe = engQe;
    }

    public BigDecimal getEngDesign() {
        return engDesign;
    }

    public void setEngDesign(BigDecimal engDesign) {
        this.engDesign = engDesign;
    }

    public BigDecimal getQaQcOpenRinr() {
        return qaQcOpenRinr;
    }

    public void setQaQcOpenRinr(BigDecimal qaQcOpenRinr) {
        this.qaQcOpenRinr = qaQcOpenRinr;
    }

    public BigDecimal getQaQcCloseRinr() {
        return qaQcCloseRinr;
    }

    public void setQaQcCloseRinr(BigDecimal qaQcCloseRinr) {
        this.qaQcCloseRinr = qaQcCloseRinr;
    }

    public BigDecimal getQaQcInsp() {
        return qaQcInsp;
    }

    public void setQaQcInsp(BigDecimal qaQcInsp) {
        this.qaQcInsp = qaQcInsp;
    }

    public BigDecimal getQaQcVendorQa() {
        return qaQcVendorQa;
    }

    public void setQaQcVendorQa(BigDecimal qaQcVendorQa) {
        this.qaQcVendorQa = qaQcVendorQa;
    }

    public BigDecimal getShipRecTime() {
        return shipRecTime;
    }

    public void setShipRecTime(BigDecimal shipRecTime) {
        this.shipRecTime = shipRecTime;
    }

    public BigDecimal getPurchTime() {
        return purchTime;
    }

    public void setPurchTime(BigDecimal purchTime) {
        this.purchTime = purchTime;
    }

    public BigDecimal getAccountingTime() {
        return accountingTime;
    }

    public void setAccountingTime(BigDecimal accountingTime) {
        this.accountingTime = accountingTime;
    }

    public BigDecimal getScrapRejectUnitCost() {
        return scrapRejectUnitCost;
    }

    public void setScrapRejectUnitCost(BigDecimal scrapRejectUnitCost) {
        this.scrapRejectUnitCost = scrapRejectUnitCost;
    }

    public BigDecimal getScrapRejectTotalUnits() {
        return scrapRejectTotalUnits;
    }

    public void setScrapRejectTotalUnits(BigDecimal scrapRejectTotalUnits) {
        this.scrapRejectTotalUnits = scrapRejectTotalUnits;
    }

    public String getScrapRejectDisp() {
        return scrapRejectDisp;
    }

    public void setScrapRejectDisp(String scrapRejectDisp) {
        this.scrapRejectDisp = scrapRejectDisp;
    }

    public BigDecimal getScrapRejectTotalCost() {
        return scrapRejectTotalCost;
    }

    public void setScrapRejectTotalCost(BigDecimal scrapRejectTotalCost) {
        this.scrapRejectTotalCost = scrapRejectTotalCost;
    }

    public BigDecimal getOtherMaterialCost() {
        return otherMaterialCost;
    }

    public void setOtherMaterialCost(BigDecimal otherMaterialCost) {
        this.otherMaterialCost = otherMaterialCost;
    }

    public boolean isIncludePopUpInformation() {
        return includePopUpInformation;
    }

    public void setIncludePopUpInformation(boolean includePopUpInformation) {
        this.includePopUpInformation = includePopUpInformation;
    }

    public boolean isShowCauseCode() {
        return showCauseCode;
    }

    public void setShowCauseCode(boolean showCauseCode) {
        this.showCauseCode = showCauseCode;
    }

    public boolean isShowDisp() {
        return showDisp;
    }

    public void setShowDisp(boolean showDisp) {
        this.showDisp = showDisp;
    }

    public List<NcDisPopupPrintReportDTO> getNcDisPopupDataList() {
        return ncDisPopupDataList;
    }

    public void setNcDisPopupDataList(List<NcDisPopupPrintReportDTO> ncDisPopupDataList) {
        this.ncDisPopupDataList = ncDisPopupDataList;
    }

    public Long getPopupId() {
        return popupId;
    }

    public void setPopupId(Long popupId) {
        this.popupId = popupId;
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

    public List<NcPdPopup> getNcPdPopupList() {
        return ncPdPopupList;
    }

    public void setNcPdPopupList(List<NcPdPopup> ncPdPopupList) {
        this.ncPdPopupList = ncPdPopupList;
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

    public List<NcGenericPop1> getNcGenericPop4List() {
        return ncGenericPop4List;
    }

    public void setNcGenericPop4List(List<NcGenericPop1> ncGenericPop4List) {
        this.ncGenericPop4List = ncGenericPop4List;
    }
}
