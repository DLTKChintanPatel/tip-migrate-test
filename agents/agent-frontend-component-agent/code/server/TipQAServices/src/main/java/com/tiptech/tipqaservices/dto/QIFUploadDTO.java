// LINT_TAG 9D778526CCD5D8E82F2641E9D3CAD69464BBFE8F448866702775A390733A747A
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
    private Long risn;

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

    public Long getRisn() {
        return risn;
    }

    public void setRisn(Long risn) {
        this.risn = risn;
    }
}
