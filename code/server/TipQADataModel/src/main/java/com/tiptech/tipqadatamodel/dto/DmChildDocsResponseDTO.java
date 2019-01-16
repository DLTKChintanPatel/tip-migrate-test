// LINT_TAG 4E0D4147ECF9D09E722C0654F325849D63FEEDE45D48B7976A6CFD85EC7AE71D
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
 *
 * @author CSD5597
 */
public class DmChildDocsResponseDTO {
private BigDecimal dmChildDocsPk;
    private BigDecimal dmsn;
    private BigDecimal childDmsn;
    private String ownedByParent;
    private String businessUnit;
    private BigDecimal childUseGroup;
    private String childDocRev;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String parentTitile;
    private String docRev;
    private String dmStaus;
    private String childDocRev1;
    private String childTitile;
    private String childDmStaus;
    private String fileName;
    private BigDecimal dmrsn;
    private String reasonModified;

    public DmChildDocsResponseDTO(Object[] element) {
        this.dmChildDocsPk = (BigDecimal) element[0];
        this.dmsn = (BigDecimal) element[1];
        this.childDmsn = (BigDecimal) element[2];
        this.ownedByParent = (String) element[3];
        this.businessUnit = (String) element[4];
        this.childUseGroup = (BigDecimal) element[5];
        this.dateModified = (element[6] != null) ? (Date) element[6] : null;
        this.whoModified = (String) element[7];
        this.parentTitile = (String) element[8];
        this.docRev = (String) element[9];
        this.dmStaus = (String) element[10];
        this.childDocRev = (String) element[11];
        this.childTitile = (String) element[12];
        this.childDmStaus = (String) element[13];
        this.fileName = (String) element[14];
        this.dmrsn = (BigDecimal) element[15];
        this.reasonModified = (String) element[16];

    }

    public BigDecimal getDmChildDocsPk() {
        return dmChildDocsPk;
    }

    public void setDmChildDocsPk(BigDecimal dmChildDocsPk) {
        this.dmChildDocsPk = dmChildDocsPk;
    }

    public BigDecimal getDmsn() {
        return dmsn;
    }

    public void setDmsn(BigDecimal dmsn) {
        this.dmsn = dmsn;
    }

    public BigDecimal getChildDmsn() {
        return childDmsn;
    }

    public void setChildDmsn(BigDecimal childDmsn) {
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

    public BigDecimal getChildUseGroup() {
        return childUseGroup;
    }

    public void setChildUseGroup(BigDecimal childUseGroup) {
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

    public String getDmStaus() {
        return dmStaus;
    }

    public void setDmStaus(String dmStaus) {
        this.dmStaus = dmStaus;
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

    public String getChildDmStaus() {
        return childDmStaus;
    }

    public void setChildDmStaus(String childDmStaus) {
        this.childDmStaus = childDmStaus;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public BigDecimal getDmrsn() {
        return dmrsn;
    }

    public void setDmrsn(BigDecimal dmrsn) {
        this.dmrsn = dmrsn;
    }

    public String getReasonModified() {
        return reasonModified;
    }

    public void setReasonModified(String reasonModified) {
        this.reasonModified = reasonModified;
    }

}

