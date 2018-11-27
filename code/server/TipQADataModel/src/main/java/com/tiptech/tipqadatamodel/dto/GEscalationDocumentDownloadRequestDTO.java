// LINT_TAG D0ED3DF657570530763D2E097B736D2C36880CC5527104069A87575077E2957A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import static java.util.Objects.isNull;

/**
 *
 * @author Ryali
 */
public class GEscalationDocumentDownloadRequestDTO {
     private long dmsn; 
     private String docRev; 
     private String fileName; 
     private String businessUnit;

    public GEscalationDocumentDownloadRequestDTO() {
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
     
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getDocRev() == null || this.getFileName() == null || isNull(this.getDmsn())) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nDocument Revision : " + getDocRev()
                    + ":\nFile Name : " + getFileName()
                    + ":\nDMSN : " + getDmsn();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
