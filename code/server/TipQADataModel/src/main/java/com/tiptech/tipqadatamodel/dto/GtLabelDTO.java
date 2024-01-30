// LINT_TAG 50357BE6E9A6291F2B8E43D3D3D7370F7364F596A3A71E66F128630A8D9CE76A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author rs
 */
public class GtLabelDTO {
    private String toolNum;
    private String toolNumDesc;
    private String partNumber;
    private Date completeDate;
    private Date nextCalDate;
    private String passFail;
    private String certificationNum;

    public GtLabelDTO() {
    }

    public GtLabelDTO(String toolNum, String partNumber, Date completeDate, Date nextCalDate, String passFail, String certificationNum, String toolNumDesc) {
        this.toolNum = toolNum;
        this.partNumber = partNumber;
        this.completeDate = completeDate;
        this.nextCalDate = nextCalDate;
        this.passFail = passFail;
        this.certificationNum = certificationNum;
        this.toolNumDesc = toolNumDesc;
    }

    public String getToolNumDesc() {
        return toolNumDesc;
    }

    public void setToolNumDesc(String toolNumDesc) {
        this.toolNumDesc = toolNumDesc;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Date getCompleteDate() {
        return completeDate;
    }

    public void setCompleteDate(Date completeDate) {
        this.completeDate = completeDate;
    }

    public Date getNextCalDate() {
        return nextCalDate;
    }

    public void setNextCalDate(Date nextCalDate) {
        this.nextCalDate = nextCalDate;
    }

    public String getPassFail() {
        return passFail;
    }

    public void setPassFail(String passFail) {
        this.passFail = passFail;
    }

    public String getCertificationNum() {
        return certificationNum;
    }

    public void setCertificationNum(String certificationNum) {
        this.certificationNum = certificationNum;
    }
}
