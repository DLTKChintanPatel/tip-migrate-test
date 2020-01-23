// LINT_TAG DD3128CCDA9A690639B3C33BF587C301BBCDD9EDD86853FDD4B64598260E1EBA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;
/**
 *
 * @author SriHarsha
 */
public class AssetStatusResponseDTO extends BaseDTO {
    //private long gtStatusPk;
    private String gtStatusCode;
    private String statusDesc;
    private String preventModUsage;
    private String businessUnit;
    private String preventTransChkOut;
    private String recalcCalDueChkOutEmp;
    private String recalcCalDueChkOutSup;
    private String recalcCalDueTransOut;
    private String status;
    private String preventToolsFromReport;
    private boolean isNew;
    private String revisedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateRevised;
    private String preventCalib;

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }
    
    
    /*private List<GtStatus> gtAssetStatusQueryScreen;
    private GtStatus assetStatus;

    public GtStatus getAssetStatus() {
        return assetStatus;
    }

    public void setAssetStatus(GtStatus assetStatus) {
        this.assetStatus = assetStatus;
    }

    public List<GtStatus> getGtAssetStatusQueryScreen() {
        return gtAssetStatusQueryScreen;
    }

    public void setGtAssetStatusQueryScreen(List<GtStatus> gtAssetStatusQueryScreen) {
        this.gtAssetStatusQueryScreen = gtAssetStatusQueryScreen;
    }*/

    /*public long getGtStatusPk() {
        return gtStatusPk;
    }

    public void setGtStatusPk(long gtStatusPk) {
        this.gtStatusPk = gtStatusPk;
    }*/

    public String getGtStatusCode() {
        return gtStatusCode;
    }

    public void setGtStatusCode(String gtStatusCode) {
        this.gtStatusCode = gtStatusCode;
    }

    public String getStatusDesc() {
        return statusDesc;
    }

    public void setStatusDesc(String statusDesc) {
        this.statusDesc = statusDesc;
    }

    public String getPreventModUsage() {
        return preventModUsage;
    }

    public void setPreventModUsage(String preventModUsage) {
        this.preventModUsage = preventModUsage;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPreventTransChkOut() {
        return preventTransChkOut;
    }

    public void setPreventTransChkOut(String preventTransChkOut) {
        this.preventTransChkOut = preventTransChkOut;
    }

    public String getRecalcCalDueChkOutEmp() {
        return recalcCalDueChkOutEmp;
    }

    public void setRecalcCalDueChkOutEmp(String recalcCalDueChkOutEmp) {
        this.recalcCalDueChkOutEmp = recalcCalDueChkOutEmp;
    }

    public String getRecalcCalDueChkOutSup() {
        return recalcCalDueChkOutSup;
    }

    public void setRecalcCalDueChkOutSup(String recalcCalDueChkOutSup) {
        this.recalcCalDueChkOutSup = recalcCalDueChkOutSup;
    }

    public String getRecalcCalDueTransOut() {
        return recalcCalDueTransOut;
    }

    public void setRecalcCalDueTransOut(String recalcCalDueTransOut) {
        this.recalcCalDueTransOut = recalcCalDueTransOut;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getPreventToolsFromReport() {
        return preventToolsFromReport;
    }

    public void setPreventToolsFromReport(String preventToolsFromReport) {
        this.preventToolsFromReport = preventToolsFromReport;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public String getPreventCalib() {
        return preventCalib;
    }

    public void setPreventCalib(String preventCalib) {
        this.preventCalib = preventCalib;
    }
    
    

}
