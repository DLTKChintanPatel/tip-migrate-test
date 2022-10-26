// LINT_TAG 480D95DBE00DC0B3EB927FFA568D2CEF8BC88A2D6C87C9F8244322BA43C5F1FE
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

import java.math.BigDecimal;
import java.util.Date;

/**
 * @author CSD5597
 */
public class DmChildDocsResponseDTO {
    private long dmChildDocsPk;
    private long dmsn;
    private long childDmsn;
    private String ownedByParent;
    private String businessUnit;
    private long childUseGroup;
    private String childDocRev;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String parentTitile;
    private String docRev;
    private String dmStatus;
    private String childDocRev1;
    private String childTitile;
    private String childDmStatus;
    private String fileName;
    private long dmrsn;
    private String reasonModified;
    private String childErrMsg;

    public DmChildDocsResponseDTO(Object[] element) {
        this.dmChildDocsPk = ((BigDecimal) element[0]).longValue();
        this.dmsn = ((BigDecimal) element[1]).longValue();
        this.childDmsn = ((BigDecimal) element[2]).longValue();
        this.ownedByParent = (String) element[3];
        this.businessUnit = (String) element[4];
        this.childUseGroup = ((BigDecimal) element[5]).longValue();
        this.dateModified = (element[6] != null) ? (Date) element[6] : null;
        this.whoModified = (String) element[7];
        this.parentTitile = (String) element[8];
        this.docRev = (String) element[9];
        this.dmStatus = (String) element[10];
        this.childDocRev = (String) element[11];
        this.childTitile = (String) element[12];
        this.childDmStatus = (String) element[13];
        this.fileName = (String) element[14];
        this.dmrsn = ((BigDecimal) element[15]).longValue();
        this.reasonModified = (String) element[16];

    }

    public long getDmChildDocsPk() {
        return dmChildDocsPk;
    }

    public void setDmChildDocsPk(long dmChildDocsPk) {
        this.dmChildDocsPk = dmChildDocsPk;
    }

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public long getChildDmsn() {
        return childDmsn;
    }

    public void setChildDmsn(long childDmsn) {
        this.childDmsn = childDmsn;
    }

    public String getOwnedByParent() {
        return ownedByParent;
    }

    public void setOwnedByParent(String ownedByParent) {
        this.ownedByParent = ownedByParent;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getChildUseGroup() {
        return childUseGroup;
    }

    public void setChildUseGroup(long childUseGroup) {
        this.childUseGroup = childUseGroup;
    }

    public String getChildDocRev() {
        return childDocRev;
    }

    public void setChildDocRev(String childDocRev) {
        this.childDocRev = childDocRev;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getParentTitile() {
        return parentTitile;
    }

    public void setParentTitile(String parentTitile) {
        this.parentTitile = parentTitile;
    }

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getDmStatus() {
        return dmStatus;
    }

    public void setDmStatus(String dmStatus) {
        this.dmStatus = dmStatus;
    }

    public String getChildDocRev1() {
        return childDocRev1;
    }

    public void setChildDocRev1(String childDocRev1) {
        this.childDocRev1 = childDocRev1;
    }

    public String getChildTitile() {
        return childTitile;
    }

    public void setChildTitile(String childTitile) {
        this.childTitile = childTitile;
    }

    public String getChildDmStatus() {
        return childDmStatus;
    }

    public void setChildDmStatus(String childDmStatus) {
        this.childDmStatus = childDmStatus;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public long getDmrsn() {
        return dmrsn;
    }

    public void setDmrsn(long dmrsn) {
        this.dmrsn = dmrsn;
    }

    public String getReasonModified() {
        return reasonModified;
    }

    public void setReasonModified(String reasonModified) {
        this.reasonModified = reasonModified;
    }

    public String getChildErrMsg() {
        return childErrMsg;
    }

    public void setChildErrMsg(String childErrMsg) {
        this.childErrMsg = childErrMsg;
    }
}

