// LINT_TAG 357E75379F36E2D27384944FB001D041C8CD00655521961B04B9A337BDFBA280
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CustomElementSaveRequestDto extends BaseDTO {
    
    private List<CustomElementDataDTO> customElementsData;
    private String loginId;
    private long moduleSn;
    private String workOrder;
    private String workCenter;
    private String operationCode;
    private long stepOrder;
    private String operationStatus;
    private String partNumber;
    private String moduleType;

    public List<CustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<CustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(long moduleSn) {
        this.moduleSn = moduleSn;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }
    
    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getModuleSn()== 0) {
            String message = "Custom Element save data request expects a value for the following : \nReceived the values :"
                    +"\nmoduleSn : " + this.getModuleSn();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }
    
}
