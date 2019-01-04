/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Date;

/**
 *
 * @author Pankaj
 */
public class DmApprResponseDTO extends BaseDTO {
    
    
    private long dmApprPk;
    private long dmsn;
    private String presp;
    private String docRev;
    private Long asmntOrder;
    private String approvedBy;
    private Date datetimeAppr;
    private String approvalStatus;
    private String businessUnit;
    private boolean isNew;

    public long getDmApprPk() {
        return dmApprPk;
    }

    public void setDmApprPk(long dmApprPk) {
        this.dmApprPk = dmApprPk;
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getPresp() {
        return presp;
    }

    public void setPresp(String presp) {
        this.presp = presp;
    }

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public Long getAsmntOrder() {
        return asmntOrder;
    }

    public void setAsmntOrder(Long asmntOrder) {
        this.asmntOrder = asmntOrder;
    }

    public String getApprovedBy() {
        return approvedBy;
    }

    public void setApprovedBy(String approvedBy) {
        this.approvedBy = approvedBy;
    }

    public Date getDatetimeAppr() {
        return datetimeAppr;
    }

    public void setDatetimeAppr(Date datetimeAppr) {
        this.datetimeAppr = datetimeAppr;
    }

    public String getApprovalStatus() {
        return approvalStatus;
    }

    public void setApprovalStatus(String approvalStatus) {
        this.approvalStatus = approvalStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
