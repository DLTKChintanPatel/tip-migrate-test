/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import java.util.Date;

/**
 *
 * @author rs
 */
public class IpRecordToProcDTO extends GProcessCodes {
    private long ipRecordToProcPk;
    private String whoModified;
    private Date dateModified;
    private boolean modified;

    public boolean isModified() {
        return modified;
    }

    public void setModified(boolean modified) {
        this.modified = modified;
    }

    public long getIpRecordToProcPk() {
        return ipRecordToProcPk;
    }

    public void setIpRecordToProcPk(long ipRecordToProcPk) {
        this.ipRecordToProcPk = ipRecordToProcPk;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
}
