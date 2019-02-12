// LINT_TAG A742EA98494599BCA97F0EFDDC3143CE8568BD6B124CBC28143BF95EEB2680CB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Ravin
 */
public class ReceivingInspectionAttachmentReportDTO extends BaseDTO {

    private String filename;

    private String businessUnit;

    public ReceivingInspectionAttachmentReportDTO() {

    }

    public ReceivingInspectionAttachmentReportDTO(Object[] element) {

        this.filename = (String) element[0];

        this.businessUnit = (String) element[1];

    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

}
