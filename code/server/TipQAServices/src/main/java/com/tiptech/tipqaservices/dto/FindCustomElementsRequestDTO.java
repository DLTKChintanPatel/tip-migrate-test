// LINT_TAG 66B232EAA94549185C07501FE76545A7172D7E1BE736B38A277D57425DC08806
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import java.util.Map;


public class FindCustomElementsRequestDTO {
    
    private String label;
    private String defaultSegmentLabel;
    private String elementType;
    private List<String> elementTypeList;
    private String businessUnit;
    private String appliesToOperation;
    private String appliesToNC;
    private String appliesToRI;
    private String appliesToIP;
    private String appliesToCH;
    private String appliesToCA;
    private String appliesToAM;
    private String appliesToDM;
    private String appliesToGT;
    private String appliesToSR;
    private String appliesToAPQ;
    private String appliesToRSK;
    private String appliesToFME;
    private String appliesToCM;
    private String appliesToSN;
    private String appliesToFleetManagement;
    private String forEventType;
    private String forEventBusinessUnit;
    private String dataCaptureLevel;
    private boolean isFromDataSegmentQuery;
    private String machineCapable;
    @JsonProperty("RStatus")
    private String RStatus;
    private Boolean queryLbu = false;
    private Map<String, String> loadOptions;
    private Boolean exportingData;

    public Boolean getQueryLbu() {
        return queryLbu;
    }

    public void setQueryLbu(Boolean queryLbu) {
        this.queryLbu = queryLbu;
    }

    public boolean isIsFromDataSegmentQuery() {
        return isFromDataSegmentQuery;
    }

    public void setIsFromDataSegmentQuery(boolean isFromDataSegmentQuery) {
        this.isFromDataSegmentQuery = isFromDataSegmentQuery;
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

    public String getElementType() {
        return elementType;
    }

    public void setElementType(String elementType) {
        this.elementType = elementType;
    }

    public List<String> getElementTypeList() {
        return elementTypeList;
    }

    public void setElementTypeList(List<String> elementTypeList) {
        this.elementTypeList = elementTypeList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }    

    public String getAppliesToOperation() {
        return appliesToOperation;
    }

    public void setAppliesToOperation(String appliesToOperation) {
        this.appliesToOperation = appliesToOperation;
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

    public String getAppliesToIP() {
        return appliesToIP;
    }

    public void setAppliesToIP(String appliesToIP) {
        this.appliesToIP = appliesToIP;
    }

    public String getAppliesToCH() {
        return appliesToCH;
    }

    public void setAppliesToCH(String appliesToCH) {
        this.appliesToCH = appliesToCH;
    }

    public String getAppliesToCA() {
        return appliesToCA;
    }

    public void setAppliesToCA(String appliesToCA) {
        this.appliesToCA = appliesToCA;
    }

    public String getAppliesToAM() {
        return appliesToAM;
    }

    public void setAppliesToAM(String appliesToAM) {
        this.appliesToAM = appliesToAM;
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

    public String getAppliesToSR() {
        return appliesToSR;
    }

    public void setAppliesToSR(String appliesToSR) {
        this.appliesToSR = appliesToSR;
    }

    public String getAppliesToFleetManagement() {
        return appliesToFleetManagement;
    }

    public void setAppliesToFleetManagement(String appliesToFleetManagement) {
        this.appliesToFleetManagement = appliesToFleetManagement;
    }

    public String getDataCaptureLevel() {
        return dataCaptureLevel;
    }

    public void setDataCaptureLevel(String dataCaptureLevel) {
        this.dataCaptureLevel = dataCaptureLevel;
    }

    public String getMachineCapable() {
        return machineCapable;
    }

    public void setMachineCapable(String machineCapable) {
        this.machineCapable = machineCapable;
    }

    public String getForEventType() {
        return forEventType;
    }

    public void setForEventType(String forEventType) {
        this.forEventType = forEventType;
    }

    public String getForEventBusinessUnit() {
        return forEventBusinessUnit;
    }

    public void setForEventBusinessUnit(String forEventBusinessUnit) {
        this.forEventBusinessUnit = forEventBusinessUnit;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public boolean validate() throws Exception {
        boolean result;
        if (StringHelper.isNullorEmpty(getBusinessUnit())) {
            String message = "Custom Element find request expects a value for the following : \nReceived the values :"
                    +"\nBusiness Unit : "+getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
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

    public boolean isFromDataSegmentQuery() {
        return isFromDataSegmentQuery;
    }

    public void setFromDataSegmentQuery(boolean fromDataSegmentQuery) {
        isFromDataSegmentQuery = fromDataSegmentQuery;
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
    
    public String getAppliesToSN() {
        return appliesToSN;
    }

    public void setAppliesToSN(String appliesToSN) {
        this.appliesToSN = appliesToSN;
    }

    public Map<String, String> getLoadOptions() {
        return loadOptions;
    }

    public void setLoadOptions(Map<String, String> loadOptions) {
        this.loadOptions = loadOptions;
    }

    public Boolean getExportingData() {
        return exportingData;
    }

    public void setExportingData(Boolean exportingData) {
        this.exportingData = exportingData;
    }
}
