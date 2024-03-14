// LINT_TAG 102186032DCC6196129CECACCFF634A9574A887CB7B074D069F6E0BB2831B7E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.Date;

public class GtCalCSVGenerateRequestDTO {
    private String toolNum;
    private String toolDesc;
    private String partNumber;
    private Date calCompleteDate;
    private Date calDueDate;
    private String passFail;
    private String certNumber;

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getToolDesc() {
        return toolDesc;
    }

    public void setToolDesc(String toolDesc) {
        this.toolDesc = toolDesc;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public Date getCalCompleteDate() {
        return calCompleteDate;
    }

    public void setCalCompleteDate(Date calCompleteDate) {
        this.calCompleteDate = calCompleteDate;
    }

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public String getPassFail() {
        return passFail;
    }

    public void setPassFail(String passFail) {
        this.passFail = passFail;
    }

    public String getCertNumber() {
        return certNumber;
    }

    public void setCertNumber(String certNumber) {
        this.certNumber = certNumber;
    }
}
