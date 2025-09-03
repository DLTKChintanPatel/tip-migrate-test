// LINT_TAG 8B1B7C68DB9809D01C7720EFBA58A1DE6FE1E58B112C77143FFFD8FF3EF629ED
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.NcCustInterfacePopup;
import com.tiptech.tipqadatamodel.domain.NcDisPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop1;
import com.tiptech.tipqadatamodel.domain.NcGenericPop10;
import com.tiptech.tipqadatamodel.domain.NcPdPopup;
import com.tiptech.tipqadatamodel.domain.NcGenericPop6;
import com.tiptech.tipqadatamodel.domain.NcMarineLocationPopup;
import com.tiptech.tipqadatamodel.domain.NcWorkCenterPopup;
import com.tiptech.tipqadatamodel.dto.DataSegmentForReportDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.NcClsPopup1ReportDTO;
import com.tiptech.tipqadatamodel.dto.NcConclusionPopupReportDTO;
import com.tiptech.tipqadatamodel.dto.NcConProdPopupPrintReportDTO;
import com.tiptech.tipqadatamodel.dto.NcCustInterfacePopup2ReportDTO;
import com.tiptech.tipqadatamodel.dto.NcGenPop1PrintReportDTO;
import com.tiptech.tipqadatamodel.dto.NcGenericPop5ReportDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.List;
import java.util.Date;


public class NcClosureReportDTO {
    private String letter;
    private BigDecimal phyQuantity;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRev;
    private long revision;
    private BigDecimal quantity;
    private List<MemoTextForReportDTO> closureCommentContent;
    private String attachment;
    private String traceableItemsAlloc;
    private String revisedBy;
    private Long popupId;
    private List<DataSegmentForReportDTO> dataSegmentList;
    private List<NcGenericPop6> ncGenericPop6List;
    private List<NcMarineLocationPopup> ncMarineLocationPopupList;
    private List<NcConProdPopupPrintReportDTO> ncConProdPopupDataList;
    private List<NcGenericPop5ReportDTO> ncGenericPop5ReportDTOList;
    private List<NcPdPopup> ncPdPopups;
    private boolean includePopUpInformation;
    private List<NcConclusionPopupReportDTO> ncConclusionPopupList;
    private List<NcGenPop1PrintReportDTO> ncGenPopup1List;
    private List<NcGenericPop10> ncPredispPop9List;
    private List<NcClsPopup1ReportDTO> ncClsPopup1List;
    private List<NcCustInterfacePopup> ncCustInterfacePopupList;
    private List<NcCustInterfacePopup2ReportDTO> ncCustInterfacePopup2List;
    private List<NcWorkCenterPopup> ncWorkCenterPopupList;
    private List<NcDisPopup> ncDisPopupDataList;
    private List<NcGenericPop1> ncGenericPop4List; /// Application uses NC_GENERIC_POP1 table for NC Generic Popup 4

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public BigDecimal getPhyQuantity() {
        return phyQuantity;
    }

    public void setPhyQuantity(BigDecimal phyQuantity) {
        this.phyQuantity = phyQuantity;
    }

    public Date getDateRev() {
        return dateRev;
    }

    public void setDateRev(Date dateRev) {
        this.dateRev = dateRev;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public List<MemoTextForReportDTO> getClosureCommentContent() {
        return closureCommentContent;
    }

    public void setClosureCommentContent(List<MemoTextForReportDTO> closureCommentContent) {
        this.closureCommentContent = closureCommentContent;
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

    public List<NcConclusionPopupReportDTO> getNcConclusionPopupList() {
        return ncConclusionPopupList;
    }

    public void setNcConclusionPopupList(List<NcConclusionPopupReportDTO> ncConclusionPopupList) {
        this.ncConclusionPopupList = ncConclusionPopupList;
    }

    public List<NcPdPopup> getNcPdPopups() {
        return ncPdPopups;
    }

    public void setNcPdPopups(List<NcPdPopup> ncPdPopups) {
        this.ncPdPopups = ncPdPopups;
    }

    public List<NcGenericPop6> getNcGenericPop6List() {
        return ncGenericPop6List;
    }

    public void setNcGenericPop6List(List<NcGenericPop6> ncGenericPop6List) {
        this.ncGenericPop6List = ncGenericPop6List;
    }

    public Long getPopupId() {
        return popupId;
    }

    public void setPopupId(Long popupId) {
        this.popupId = popupId;
    }

    public List<NcMarineLocationPopup> getNcMarineLocationPopupList() {
        return ncMarineLocationPopupList;
    }

    public void setNcMarineLocationPopupList(List<NcMarineLocationPopup> ncMarineLocationPopupList) {
        this.ncMarineLocationPopupList = ncMarineLocationPopupList;
    }

    public List<NcConProdPopupPrintReportDTO> getNcConProdPopupDataList() {
        return ncConProdPopupDataList;
    }

    public void setNcConProdPopupDataList(List<NcConProdPopupPrintReportDTO> ncConProdPopupDataList) {
        this.ncConProdPopupDataList = ncConProdPopupDataList;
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

    public List<NcClsPopup1ReportDTO> getNcClsPopup1List() {
        return ncClsPopup1List;
    }

    public void setNcClsPopup1List(List<NcClsPopup1ReportDTO> ncClsPopup1List) {
        this.ncClsPopup1List = ncClsPopup1List;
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

    public List<NcDisPopup> getNcDisPopupDataList() {
        return ncDisPopupDataList;
    }

    public void setNcDisPopupDataList(List<NcDisPopup> ncDisPopupDataList) {
        this.ncDisPopupDataList = ncDisPopupDataList;
    }

    public List<NcGenericPop1> getNcGenericPop4List() {
        return ncGenericPop4List;
    }

    public void setNcGenericPop4List(List<NcGenericPop1> ncGenericPop4List) {
        this.ncGenericPop4List = ncGenericPop4List;
    }
}
