// LINT_TAG 823553CC244515A2B0A7E26A64D8D98DEE31D3611ACA8561FAA41E05917A43B4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

//import com.fasterxml.jackson.annotation.JsonProperty;
//import org.w3c.dom.Document;

/**
 *
 * @author mwi
 */
public class QIFUploadDTO extends BaseDTO {
    
    private String businessUnit;
    private String loginId;
    //@JsonProperty("xmlFile")
    //private Document xmlFile;
    private String xmlString;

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

    //public Document getXmlFile() {
    //    return xmlFile;
    //}

    //public void setXmlFile(Document xmlFile) {
    //    this.xmlFile = xmlFile;
    //}

    public String getXmlString() {
        return xmlString;
    }

    public void setXmlString(String xmlString) {
        this.xmlString = xmlString;
    }    
}
