// LINT_TAG F66557A0718EA0C206018ECDE33BA0B50E1865B234C77D2C3D95ABCD750B93D5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class CustomElementDTO extends BaseDTO{
    
    private long elementId;
    private long GUiElementsPk;
    private String label;
    private String defaultSegmentLabel;
    private String segmentLabel;
    private String elementType;
    private String attributes;
    private String mruCapable;
    private String isRequired;
    private String isLocked;
    private String canFlowOver;
    private String screenName;
    private String groupName; 
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private long revision;
    private String businessUnit;
    private String appliesToOperation;
    private String appliesToAM;
    private String appliesToCA;
    private String appliesToCH;
    private String appliesToDM;
    private String appliesToGT;
    private String appliesToIP;
    private String appliesToNC;
    private String appliesToRI;
    private String appliesToSN;
    private String appliesToSR;
    private String appliesToAPQ;
    private String appliesToRSK;
    private String appliesToFME;
    private String appliesToCM;
    private String appliesToFleetManagement;
    private String dataCaptureLevel;
    private String carryForwardData;
    private String machineCapable;
    private String machineDataRetrievalMethod;
    private String machineDataDeviceId;
    private String machineDataTestName;
    private String RStatus;
    private String toleranceValidation;
    private String segmentStyle;
    private String segmentStyleFormData;
    private String segmentStyleHours;
    private String segmentStyleUse;
    private boolean canPrint;

    public long getElementId() {
        return elementId;
    }

    public void setElementId(long elementId) {
        this.elementId = elementId;
    }

    public long getGUiElementsPk() {
        return GUiElementsPk;
    }

    public void setGUiElementsPk(long GUiElementsPk) {
        this.GUiElementsPk = GUiElementsPk;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public String getDefaultSegmentLabel() {
        return defaultSegmentLabel;
    }

    public void setDefaultSegmentLabel(String defaultSegmentLabel) {
        this.defaultSegmentLabel = defaultSegmentLabel;
    }

    public String getSegmentLabel() {
        return segmentLabel;
    }

    public void setSegmentLabel(String segmentLabel) {
        this.segmentLabel = segmentLabel;
    }

    public String getEffectiveSegmentLabel() {
        if (segmentLabel != null && !segmentLabel.trim().isEmpty()) return segmentLabel;
        if (defaultSegmentLabel != null && !defaultSegmentLabel.trim().isEmpty()) return defaultSegmentLabel;
        // Bug 2661733: third fallback used to return label unchecked, so a row with all three
        // label sources null (or empty) leaked null into the jasper field expression and rendered
        // a blank heading in the Data Segment report. Guard the same way as the prior branches.
        if (label != null && !label.trim().isEmpty()) return label;
        return "";
    }

    public String getElementType() {
        return elementType;
    }

    public void setElementType(String elementType) {
        this.elementType = elementType;
    }

    public String getAttributes() {
        return attributes;
    }

    public void setAttributes(String attributes) {
        this.attributes = attributes;
    }

    public String getMruCapable() {
        return mruCapable;
    }

    public void setMruCapable(String mruCapable) {
        this.mruCapable = mruCapable;
    }

    public String getGroupName() {
        return groupName;
    }

    public void setGroupName(String groupName) {
        this.groupName = groupName;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getIsRequired() {
        return isRequired;
    }

    public void setIsRequired(String isRequired) {
        this.isRequired = isRequired;
    }

    public String getAppliesToOperation() {
        return appliesToOperation;
    }

    public void setAppliesToOperation(String appliesToOperation) {
        this.appliesToOperation = appliesToOperation;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getAppliesToAM() {
        return appliesToAM;
    }

    public void setAppliesToAM(String appliesToAM) {
        this.appliesToAM = appliesToAM;
    }

    public String getAppliesToCA() {
        return appliesToCA;
    }

    public void setAppliesToCA(String appliesToCA) {
        this.appliesToCA = appliesToCA;
    }

    public String getAppliesToCH() {
        return appliesToCH;
    }

    public void setAppliesToCH(String appliesToCH) {
        this.appliesToCH = appliesToCH;
    }

    public String getAppliesToDM() {
        return appliesToDM;
    }

    public void setAppliesToDM(String appliesToDM) {
        this.appliesToDM = appliesToDM;
    }

    public String getAppliesToGT() {
        return appliesToGT;
    }

    public void setAppliesToGT(String appliesToGT) {
        this.appliesToGT = appliesToGT;
    }

    public String getAppliesToIP() {
        return appliesToIP;
    }

    public void setAppliesToIP(String appliesToIP) {
        this.appliesToIP = appliesToIP;
    }

    public String getAppliesToNC() {
        return appliesToNC;
    }

    public void setAppliesToNC(String appliesToNC) {
        this.appliesToNC = appliesToNC;
    }

    public String getAppliesToRI() {
        return appliesToRI;
    }

    public void setAppliesToRI(String appliesToRI) {
        this.appliesToRI = appliesToRI;
    }

    public String getAppliesToSN() {
        return appliesToSN;
    }

    public void setAppliesToSN(String appliesToSN) {
        this.appliesToSN = appliesToSN;
    }

    public String getAppliesToSR() {
        return appliesToSR;
    }

    public void setAppliesToSR(String appliesToSR) {
        this.appliesToSR = appliesToSR;
    }

    public String getDataCaptureLevel() {
        return dataCaptureLevel;
    }

    public void setDataCaptureLevel(String dataCaptureLevel) {
        this.dataCaptureLevel = dataCaptureLevel;
    }

    public String getCarryForwardData() {
        return StringHelper.isNullorEmpty(carryForwardData)? "F" : carryForwardData;
    }

    public void setCarryForwardData(String carryForwardData) {
        this.carryForwardData = carryForwardData;
    }

    public String getMachineCapable() {
        return machineCapable;
    }

    public void setMachineCapable(String machineCapable) {
        this.machineCapable = machineCapable;
    }

    public String getMachineDataRetrievalMethod() {
        return machineDataRetrievalMethod;
    }

    public void setMachineDataRetrievalMethod(String machineDataRetrievalMethod) {
        this.machineDataRetrievalMethod = machineDataRetrievalMethod;
    }

    public String getMachineDataDeviceId() {
        return machineDataDeviceId;
    }

    public void setMachineDataDeviceId(String machineDataDeviceId) {
        this.machineDataDeviceId = machineDataDeviceId;
    }

    public String getMachineDataTestName() {
        return machineDataTestName;
    }

    public void setMachineDataTestName(String machineDataTestName) {
        this.machineDataTestName = machineDataTestName;
    }

    public String getIsLocked() {
        return isLocked;
    }

    public void setIsLocked(String isLocked) {
        this.isLocked = isLocked;
    }

    public String getCanFlowOver() {
        return canFlowOver;
    }

    public void setCanFlowOver(String canFlowOver) {
        this.canFlowOver = canFlowOver;
    }

    public String getAppliesToAPQ() {
        return appliesToAPQ;
    }

    public void setAppliesToAPQ(String appliesToAPQ) {
        this.appliesToAPQ = appliesToAPQ;
    }

    public String getAppliesToRSK() {
        return appliesToRSK;
    }

    public void setAppliesToRSK(String appliesToRSK) {
        this.appliesToRSK = appliesToRSK;
    }

    public String getAppliesToFME() {
        return appliesToFME;
    }

    public void setAppliesToFME(String appliesToFME) {
        this.appliesToFME = appliesToFME;
    }

    public String getAppliesToCM() {
        return appliesToCM;
    }

    public void setAppliesToCM(String appliesToCM) {
        this.appliesToCM = appliesToCM;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getToleranceValidation() {
        return toleranceValidation;
    }

    public void setToleranceValidation(String toleranceValidation) {
        this.toleranceValidation = toleranceValidation;
    }

    public String getAppliesToFleetManagement() {
        return appliesToFleetManagement;
    }

    public void setAppliesToFleetManagement(String appliesToFleetManagement) {
        this.appliesToFleetManagement = appliesToFleetManagement;
    }

    public String getSegmentStyle() {
        return segmentStyle;
    }

    public void setSegmentStyle(String segmentStyle) {
        this.segmentStyle = segmentStyle;
    }

    public String getSegmentStyleFormData() {
        return segmentStyleFormData;
    }

    public void setSegmentStyleFormData(String segmentStyleFormData) {
        this.segmentStyleFormData = segmentStyleFormData;
    }

    public String getSegmentStyleHours() {
        return segmentStyleHours;
    }

    public void setSegmentStyleHours(String segmentStyleHours) {
        this.segmentStyleHours = segmentStyleHours;
    }

    public String getSegmentStyleUse() {
        return segmentStyleUse;
    }

    public void setSegmentStyleUse(String segmentStyleUse) {
        this.segmentStyleUse = segmentStyleUse;
    }

    public boolean isCanPrint() {
        return canPrint;
    }

    public void setCanPrint(boolean canPrint) {
        this.canPrint = canPrint;
    }

    @Override
    public String toString() {
        return "CustomElementDTO{" + "elementId=" + elementId + ", GUiElementsPk=" + GUiElementsPk + ", label=" + label + ", elementType=" + elementType + ", attributes=" + attributes + ", mruCapable=" + mruCapable + ", isRequired=" + isRequired + ", screenName=" + screenName + ", groupName=" + groupName + ", whoModified=" + whoModified + ", dateModified=" + dateModified + ", revision=" + revision + ", businessUnit=" + businessUnit + ", appliesToOperation=" + appliesToOperation + ", appliesToAM=" + appliesToAM + ", appliesToCA=" + appliesToCA + ", appliesToCH=" + appliesToCH + ", appliesToDM=" + appliesToDM + ", appliesToGT=" + appliesToGT + ", appliesToIP=" + appliesToIP + ", appliesToNC=" + appliesToNC + ", appliesToRI=" + appliesToRI + ", appliesToSN=" + appliesToSN + ", appliesToSR=" + appliesToSR + ", appliesToAPQ=" + appliesToAPQ + ", appliesToRSK=" + appliesToRSK + ",appliesToFME=" + appliesToFME + ", RStatus=" + RStatus + '}';
    }

}
