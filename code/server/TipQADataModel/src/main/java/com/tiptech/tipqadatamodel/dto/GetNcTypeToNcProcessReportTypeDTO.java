// LINT_TAG 24F272EA6F779AC62F2F1DB891D3C55758DD67643A33710A8C33425EA375D5BA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.NcProcessReport;
import com.tiptech.tipqadatamodel.domain.NcTypeRptTypeRel;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import org.springframework.beans.BeanUtils;

import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class GetNcTypeToNcProcessReportTypeDTO {
    private String ncType;
    private String businessUnit;
    private String ncRptType;
    private String ncRptIntExt;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String allowReportNew;
    private String allowReportSpr;
    private String allowReportWpd;
    private String allowReportWca;
    private String allowReportWd;
    private String allowReportWa;
    private String allowReportWcl;
    private String allowReportCls;
    private String allowReportVd;
    private long ncTypeRptTypeRelPk;
    private String isNew;
    private String isEdited;
    private String isDelete;
    private String origBusinessUnit;

    public GetNcTypeToNcProcessReportTypeDTO(Object[] element) {
        this.ncType = (String)element[0];
        this.ncRptType = (String)element[1];
        this.businessUnit = (String)element[2];
        this.ncTypeRptTypeRelPk = (element[3] != null) ? ((Number)element[3]).longValue() : 0;
        this.whoModified = (String)element[4];
        this.dateModified = (element[5] != null) ? (Date)element[5] : null;
        this.ncRptIntExt = (String)element[6];
        this.allowReportNew = (String)element[7];
        this.allowReportSpr = (String)element[8];
        this.allowReportWpd = (String)element[9];
        this.allowReportWca = (String)element[10];
        this.allowReportWd = (String)element[11];
        this.allowReportWa = (String)element[12];
        this.allowReportWcl = (String)element[13];
        this.allowReportCls = (String)element[14];
        this.allowReportVd = (String)element[15];
        this.isNew = "F";
        this.isEdited = "F";
        this.isDelete = "F";

    }

    public GetNcTypeToNcProcessReportTypeDTO(String ncType, String businessUnit, String ncRptType, String ncRptIntExt, String whoModified, Date dateModified, String allowReportNew, String allowReportSpr, String allowReportWpd, String allowReportWca, String allowReportWd, String allowReportWa, String allowReportWcl, String allowReportCls, String allowReportVd, long ncTypeRptTypeRelPk, String isNew, String isEdited, String isDelete) {
        this.ncType = ncType;
        this.businessUnit = businessUnit;
        this.ncRptType = ncRptType;
        this.ncRptIntExt = ncRptIntExt;
        this.whoModified = whoModified;
        this.dateModified = dateModified;
        this.allowReportNew = allowReportNew;
        this.allowReportSpr = allowReportSpr;
        this.allowReportWpd = allowReportWpd;
        this.allowReportWca = allowReportWca;
        this.allowReportWd = allowReportWd;
        this.allowReportWa = allowReportWa;
        this.allowReportWcl = allowReportWcl;
        this.allowReportCls = allowReportCls;
        this.allowReportVd = allowReportVd;
        this.ncTypeRptTypeRelPk = ncTypeRptTypeRelPk;
        this.isNew = isNew;
        this.isEdited = isEdited;
        this.isDelete = isDelete;
    }
    
    public GetNcTypeToNcProcessReportTypeDTO(NcTypeRptTypeRel ncTypeRptTypeRel, NcProcessReport ncProcessReport) {
        BeanUtils.copyProperties(ncProcessReport, this);
        BeanUtils.copyProperties(ncTypeRptTypeRel, this);
        this.isNew = "F";
        this.isEdited = "F";
        this.isDelete = "F";
    }
    

    public String getIsNew() {
        return isNew;
    }

    public void setIsNew(String isNew) {
        this.isNew = isNew;
    }

    public String getIsEdited() {
        return isEdited;
    }

    public void setIsEdited(String isEdited) {
        this.isEdited = isEdited;
    }

    public String getIsDelete() {
        return isDelete;
    }

    public void setIsDelete(String isDelete) {
        this.isDelete = isDelete;
    }
    
    

    public long getNcTypeRptTypeRelPk() {
        return ncTypeRptTypeRelPk;
    }

    public void setNcTypeRptTypeRelPk(long ncTypeRptTypeRelPk) {
        this.ncTypeRptTypeRelPk = ncTypeRptTypeRelPk;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNcRptType() {
        return ncRptType;
    }

    public void setNcRptType(String ncRptType) {
        this.ncRptType = ncRptType;
    }

    public String getNcRptIntExt() {
        return ncRptIntExt;
    }

    public void setNcRptIntExt(String ncRptIntExt) {
        this.ncRptIntExt = ncRptIntExt;
    }

    public String getAllowReportNew() {
        return allowReportNew;
    }

    public void setAllowReportNew(String allowReportNew) {
        this.allowReportNew = allowReportNew;
    }

    public String getAllowReportSpr() {
        return allowReportSpr;
    }

    public void setAllowReportSpr(String allowReportSpr) {
        this.allowReportSpr = allowReportSpr;
    }

    public String getAllowReportWpd() {
        return allowReportWpd;
    }

    public void setAllowReportWpd(String allowReportWpd) {
        this.allowReportWpd = allowReportWpd;
    }

    public String getAllowReportWca() {
        return allowReportWca;
    }

    public void setAllowReportWca(String allowReportWca) {
        this.allowReportWca = allowReportWca;
    }

    public String getAllowReportWd() {
        return allowReportWd;
    }

    public void setAllowReportWd(String allowReportWd) {
        this.allowReportWd = allowReportWd;
    }

    public String getAllowReportWa() {
        return allowReportWa;
    }

    public void setAllowReportWa(String allowReportWa) {
        this.allowReportWa = allowReportWa;
    }

    public String getAllowReportWcl() {
        return allowReportWcl;
    }

    public void setAllowReportWcl(String allowReportWcl) {
        this.allowReportWcl = allowReportWcl;
    }

    public String getAllowReportCls() {
        return allowReportCls;
    }

    public void setAllowReportCls(String allowReportCls) {
        this.allowReportCls = allowReportCls;
    }

    public String getAllowReportVd() {
        return allowReportVd;
    }

    public void setAllowReportVd(String allowReportVd) {
        this.allowReportVd = allowReportVd;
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

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
}
