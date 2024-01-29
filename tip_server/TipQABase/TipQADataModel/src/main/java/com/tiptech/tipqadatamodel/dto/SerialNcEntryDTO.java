/*
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class SerialNcEntryDTO implements Comparable {

    private String serialNumber;
    private Long ncsn;
    private String ncStatus;
    private Date dateModified;
    private String ncLetter;
    private Long lineNumber;
    private String disposition;

    public SerialNcEntryDTO() {
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    
    public int compareTo(Object item) {
        SerialNcEntryDTO sn2 = (SerialNcEntryDTO) item;
        int comp;
        if ( StringUtils.isEmpty(this.serialNumber) && StringUtils.isEmpty(sn2.getSerialNumber()) ) {
            comp = 0;
        } else if (StringUtils.isEmpty(this.serialNumber) && StringUtils.isNotEmpty(sn2.getSerialNumber()) ) {
            comp = -1;
        } else if ( StringUtils.isEmpty(sn2.getSerialNumber()) ) {
            comp = 1;
        } else {
            comp = this.serialNumber.compareTo(sn2.getSerialNumber());
        }
        if ( comp != 0) {
            return comp;
        }
        
        if ( this.ncsn == null  && sn2.getNcsn() == null) {
            comp = 0;
        } else if ( this.ncsn == null  && sn2.getNcsn() != null) {
            comp = -1;
        } else if (sn2.getNcsn() == null) {
            comp = 1;
        } else {
            comp = this.ncsn.compareTo(sn2.getNcsn());
        }
        if ( comp != 0) {
            return comp;
        }
        
        if ( StringUtils.isEmpty(this.ncLetter) && StringUtils.isEmpty(sn2.getNcLetter()) ) {
            comp = 0;
        } else if ( StringUtils.isEmpty(this.ncLetter) && StringUtils.isEmpty(sn2.getNcLetter()) ) {
            comp = -1;
        } else if ( StringUtils.isEmpty(sn2.getNcLetter()) ) {
            comp = 1;
        } else {
            comp = this.ncLetter.compareTo(sn2.getNcLetter());
        }
        if ( comp != 0) {
            return comp;
        }
        
        if ( this.lineNumber == null  && sn2.getLineNumber() == null) {
            comp = 0;
        } else if ( this.lineNumber == null  && sn2.getLineNumber() != null) {
            comp = -1;
        } else if (sn2.getLineNumber() == null) {
            comp = 1;
        } else {
            comp = this.lineNumber.compareTo(sn2.getLineNumber());
        }
        
        return comp;
    }
}
