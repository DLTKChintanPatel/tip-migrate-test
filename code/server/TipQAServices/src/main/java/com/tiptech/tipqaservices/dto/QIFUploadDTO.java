// LINT_TAG 823553CC244515A2B0A7E26A64D8D98DEE31D3611ACA8561FAA41E05917A43B4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author mwi
 */
public class QIFUploadDTO extends BaseDTO {
    
    private String businessUnit;
    private String loginId;
    private String xmlString;
    private SaveInspectionRowRequestDTO  inspectionData;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getXmlString() {
        return xmlString;
    }

    public void setXmlString(String xmlString) {
        this.xmlString = xmlString;
    }  

    public SaveInspectionRowRequestDTO getInspectionData() {
        return inspectionData;
    }

    public void setInspectionData(SaveInspectionRowRequestDTO inspectionData) {
        this.inspectionData = inspectionData;
    }
    
    
}
