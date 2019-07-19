// LINT_TAG 478AFD923BF5FA7CBDAE44DFDC641AB249FE0DFE2E84AB4B02512C05731EEDA3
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
}
