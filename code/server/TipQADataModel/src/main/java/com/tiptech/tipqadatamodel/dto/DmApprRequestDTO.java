// LINT_TAG 57281B4C01A4C515AA5C69E4BB5ACC4C5F2D8DF952DD6C395EAECA71668D6BC2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Pankaj
 */
public class DmApprRequestDTO extends BaseRequestDTO {

    private long dmApprPk;
    private long dmsn;
    private String presp;
    private String docRev;
    private Long asmntOrder;
    private String approvedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date datetimeAppr;
    private String approvalStatus;
    private String businessUnit;
    private boolean isNew;
    private String groupId;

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

    public String getGroupId() {
        return groupId;
    }

    public void setGroupId(String groupId) {
        this.groupId = groupId;
    }
    
}
