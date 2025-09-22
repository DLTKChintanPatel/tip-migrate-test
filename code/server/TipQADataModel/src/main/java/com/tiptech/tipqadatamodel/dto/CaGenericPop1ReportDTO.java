package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.interfaces.PopupReportData;

import java.util.List;

public class CaGenericPop1ReportDTO implements PopupReportData {
    private long casn;
    private String caLetter;
    private String discoveryOp;
    private String dateDiscovered;
    private String departmentResp;
    private String partNumber;
    private String drawingNumber;
    private String drawingRev;
    private String drawingSheet;
    private String drawingZone;
    private String drawAttach1;
    private String drawAttach2;
    private String drawAttach3;
    private String drawAttach4;
    private String businessUnit;
    private Long caLetterOrd;
    private String locationResp;
    private String workCenterResp;
    private List<MemoTextForReportDTO> discrepantCharacteristicContent;
    private List<MemoTextForReportDTO> extentOfDiscrepancyContent;

    public CaGenericPop1ReportDTO() {}

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }

    public String getDiscoveryOp() {
        return discoveryOp;
    }

    public void setDiscoveryOp(String discoveryOp) {
        this.discoveryOp = discoveryOp;
    }

    public String getDateDiscovered() {
        return dateDiscovered;
    }

    public void setDateDiscovered(String dateDiscovered) {
        this.dateDiscovered = dateDiscovered;
    }

    public String getDepartmentResp() {
        return departmentResp;
    }

    public void setDepartmentResp(String departmentResp) {
        this.departmentResp = departmentResp;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getDrawingNumber() {
        return drawingNumber;
    }

    public void setDrawingNumber(String drawingNumber) {
        this.drawingNumber = drawingNumber;
    }

    public String getDrawingRev() {
        return drawingRev;
    }

    public void setDrawingRev(String drawingRev) {
        this.drawingRev = drawingRev;
    }

    public String getDrawingSheet() {
        return drawingSheet;
    }

    public void setDrawingSheet(String drawingSheet) {
        this.drawingSheet = drawingSheet;
    }

    public String getDrawingZone() {
        return drawingZone;
    }

    public void setDrawingZone(String drawingZone) {
        this.drawingZone = drawingZone;
    }

    public String getDrawAttach1() {
        return drawAttach1;
    }

    public void setDrawAttach1(String drawAttach1) {
        this.drawAttach1 = drawAttach1;
    }

    public String getDrawAttach2() {
        return drawAttach2;
    }

    public void setDrawAttach2(String drawAttach2) {
        this.drawAttach2 = drawAttach2;
    }

    public String getDrawAttach3() {
        return drawAttach3;
    }

    public void setDrawAttach3(String drawAttach3) {
        this.drawAttach3 = drawAttach3;
    }

    public String getDrawAttach4() {
        return drawAttach4;
    }

    public void setDrawAttach4(String drawAttach4) {
        this.drawAttach4 = drawAttach4;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getCaLetterOrd() {
        return caLetterOrd;
    }

    public void setCaLetterOrd(Long caLetterOrd) {
        this.caLetterOrd = caLetterOrd;
    }

    public String getLocationResp() {
        return locationResp;
    }

    public void setLocationResp(String locationResp) {
        this.locationResp = locationResp;
    }

    public String getWorkCenterResp() {
        return workCenterResp;
    }

    public void setWorkCenterResp(String workCenterResp) {
        this.workCenterResp = workCenterResp;
    }

    public List<MemoTextForReportDTO> getDiscrepantCharacteristicContent() {
        return discrepantCharacteristicContent;
    }

    public void setDiscrepantCharacteristicContent(List<MemoTextForReportDTO> discrepantCharacteristicContent) {
        this.discrepantCharacteristicContent = discrepantCharacteristicContent;
    }

    public List<MemoTextForReportDTO> getExtentOfDiscrepancyContent() {
        return extentOfDiscrepancyContent;
    }

    public void setExtentOfDiscrepancyContent(List<MemoTextForReportDTO> extentOfDiscrepancyContent) {
        this.extentOfDiscrepancyContent = extentOfDiscrepancyContent;
    }
}