// LINT_TAG 5B4C1A42C44D023BB20B227910F04365BC87A73814A62B3FDED28D4D42DBF660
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
