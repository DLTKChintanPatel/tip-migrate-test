// LINT_TAG 1A0871BDF5CAEEAB319D1CAE6245CF7A1C2F33714BD57183555ACA1E1B1BF43B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class GtCertificationLetterDTO {
    private long gtsn;
    private boolean showImage;
    private String businessUnit;
    private boolean isReportTypePDF;
    public boolean isShowImage() {
        return showImage;
    }

    public void setShowImage(boolean showImage) {
        this.showImage = showImage;
    }

    public long getGtsn() {
        return gtsn;
    }

    public void setGtsn(long gtsn) {
        this.gtsn = gtsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public boolean isIsReportTypePDF() {  return isReportTypePDF; }
    public void setIsReportTypePDF(boolean isReportTypePDF) { this.isReportTypePDF = isReportTypePDF; }
}
