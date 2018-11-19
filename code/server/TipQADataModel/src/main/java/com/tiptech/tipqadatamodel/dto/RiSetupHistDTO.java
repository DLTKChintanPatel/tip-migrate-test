// LINT_TAG E02DA6111355B7803DD1138785EC74EE61DDB48F87358C12307CDE2BC6A4A31A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author Paul
 */
public class RiSetupHistDTO {

    private long risetupSn;
    private Date revisionDate;
    private String revisedBy;

    public RiSetupHistDTO() {
    }

    public long getRisetupSn() {
        return risetupSn;
    }

    public void setRisetupSn(long risetupSn) {
        this.risetupSn = risetupSn;
    }

    public Date getRevisionDate() {
        return revisionDate;
    }

    public void setRevisionDate(Date revisionDate) {
        this.revisionDate = revisionDate;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

}
