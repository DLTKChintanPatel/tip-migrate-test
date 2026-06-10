// LINT_TAG 6E6E723715E90BF67296B7E8C7B6817EA79E1C63B90EF80E7286A29BF2A919E8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.io.IOException;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.Date;

import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.TipUtils;

/**
 *
 * @author rs
 */
public class CertificationLetterDTO {
    private Long gtsn;
    private String toolNum;
    private String loginId;
    private Long calMtsn;
    private Date completeDate;
    private BigDecimal tempature;
    private BigDecimal humidity;
    private String calPassFail;
    private String calAdjReq;
    private String modelNum;
    private String manufacturerSn;
    private String toolNumDesc;
    private String invRefDoc;
    private String poNumber;
    private String category;
    private String unitOfMeasure;
    private String commRefNum;
    private String manufacturer;
    private Long certReportMtsn;
    private String gType;
    private String certificateNum;
    private Long frequency;
    private Date nextCalDate;
    private String frequencyType;
    private String  drawingNumber;
    private String inspectorRemarks;

    public CertificationLetterDTO() {
    }
    
    public CertificationLetterDTO(Object item[]) throws SQLException, IOException {
        this.gtsn = (item[0] != null) ? ((Number)item[0]).longValue() : null;
        this.toolNum = (String) item[1];
        this.loginId = (String) item[2];
        this.calMtsn = (item[3] != null) ? ((Number)item[3]).longValue() : null;
        this.completeDate = (Date) item[4];
        this.tempature = (item[5] != null) ? ((BigDecimal)item[5]) : null;
        this.humidity = (item[6] != null) ? ((BigDecimal)item[6]) : null;
        this.calPassFail = (String) item[7];
        this.calAdjReq = (String) item[8];
        this.modelNum = (String) item[9];
        this.manufacturerSn = (String) item[10];
        this.toolNumDesc = (String) item[11];
        this.invRefDoc = (String) item[12];
        this.poNumber = (String) item[13];
        this.category = (String) item[14];
        this.unitOfMeasure = (String) item[15];
        this.commRefNum = (String) item[16];
        this.manufacturer = (String) item[17];
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            this.inspectorRemarks = TipUtils.clobToStringWithNewLine(item[18]);
        }
        else {
            this.inspectorRemarks = (String) item[18];
        }
        this.certReportMtsn = (item[19] != null) ? ((Number)item[19]).longValue() : null;
        this.gType = (String) item[20];
        this.certificateNum = (String) item[21];
        this.frequency = (item[22] != null) ? ((Number)item[22]).longValue() : null;
        this.nextCalDate = (Date) item[23];
        this.frequencyType = (String) item[24];;
    }

    public CertificationLetterDTO(Long gtsn, String toolNum, String loginId, Long calMtsn, Date completeDate, BigDecimal tempature, BigDecimal humidity, String calPassFail, String calAdjReq, String modelNum, String manufacturerSn, String toolNumDesc, String invRefDoc, String poNumber, String category, String unitOfMeasure, String commRefNum, String manufacturer, Long certReportMtsn) {
        this.gtsn = gtsn;
        this.toolNum = toolNum;
        this.loginId = loginId;
        this.calMtsn = calMtsn;
        this.completeDate = completeDate;
        this.tempature = tempature;
        this.humidity = humidity;
        this.calPassFail = calPassFail;
        this.calAdjReq = calAdjReq;
        this.modelNum = modelNum;
        this.manufacturerSn = manufacturerSn;
        this.toolNumDesc = toolNumDesc;
        this.invRefDoc = invRefDoc;
        this.poNumber = poNumber;
        this.category = category;
        this.unitOfMeasure = unitOfMeasure;
        this.commRefNum = commRefNum;
        this.manufacturer = manufacturer;
        this.certReportMtsn = certReportMtsn;
    }

    public String getgType() {
        return gType;
    }

    public void setgType(String gType) {
        this.gType = gType;
    }

    public Long getGtsn() {
        return gtsn;
    }

    public void setGtsn(Long gtsn) {
        this.gtsn = gtsn;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Long getCalMtsn() {
        return calMtsn;
    }

    public void setCalMtsn(Long calMtsn) {
        this.calMtsn = calMtsn;
    }

    public Date getCompleteDate() {
        return completeDate;
    }

    public void setCompleteDate(Date completeDate) {
        this.completeDate = completeDate;
    }

    public BigDecimal getTempature() {
        return tempature;
    }

    public void setTempature(BigDecimal tempature) {
        this.tempature = tempature;
    }

    public BigDecimal getHumidity() {
        return humidity;
    }

    public void setHumidity(BigDecimal humidity) {
        this.humidity = humidity;
    }

    public String getCalPassFail() {
        return calPassFail;
    }

    public void setCalPassFail(String calPassFail) {
        this.calPassFail = calPassFail;
    }

    public String getCalAdjReq() {
        return calAdjReq;
    }

    public void setCalAdjReq(String calAdjReq) {
        this.calAdjReq = calAdjReq;
    }

    public String getModelNum() {
        return modelNum;
    }

    public void setModelNum(String modelNum) {
        this.modelNum = modelNum;
    }

    public String getManufacturerSn() {
        return manufacturerSn;
    }

    public void setManufacturerSn(String manufacturerSn) {
        this.manufacturerSn = manufacturerSn;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getInvRefDoc() {
        return invRefDoc;
    }

    public void setInvRefDoc(String invRefDoc) {
        this.invRefDoc = invRefDoc;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getUnitOfMeasure() {
        return unitOfMeasure;
    }

    public void setUnitOfMeasure(String unitOfMeasure) {
        this.unitOfMeasure = unitOfMeasure;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public Long getCertReportMtsn() {
        return certReportMtsn;
    }

    public void setCertReportMtsn(Long certReportMtsn) {
        this.certReportMtsn = certReportMtsn;
    }

    public String getCertificateNum() {
        return certificateNum;
    }

    public void setCertificateNum(String certificateNum) {
        this.certificateNum = certificateNum;
    }

    public Long getFrequency() {
        return frequency;
    }

    public void setFrequency(Long frequency) {
        this.frequency = frequency;
    }

    public Date getNextCalDate() {
        return nextCalDate;
    }

    public void setNextCalDate(Date nextCalDate) {
        this.nextCalDate = nextCalDate;
    }

    public String getDrawingNumber() {
        return drawingNumber;
    }

    public void setDrawingNumber(String drawingNumber) {
        this.drawingNumber = drawingNumber;
    }

    public String getFrequencyType() {
        return frequencyType;
    }

    public void setFrequencyType(String frequencyType) {
        this.frequencyType = frequencyType;
    }

    public String getInspectorRemarks() {
        return inspectorRemarks;
    }

    public void setInspectorRemarks(String inspectorRemarks) {
        this.inspectorRemarks = inspectorRemarks;
    }
}
