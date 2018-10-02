// LINT_TAG 88978080B331BA951E52594A1148E5D2E7A44CDDE2123A90071F1E63156A7D87
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class GetNcTypeToNcProcessReportTypeDTO {
    private String ncType;
    private String businessUnit;
    private String ncRptType;
    private String ncRptIntExt;
    private String allowReportNew;
    private String allowReportSpr;
    private String ncRptIntWpd;
    private String ncRptIntWca;
    private String ncRptIntWd;
    private String ncRptIntWa;
    private String ncRptIntWcl;
    private String ncRptIntCls;
    private String ncRptIntVd;
    private long ncTypeRptTypeRelPk;
    private String isNew;
    private String isEdited;
    private String isDelete;

    public GetNcTypeToNcProcessReportTypeDTO(Object[] element) {
        this.ncType = (String)element[0];
        this.ncRptType = (String)element[1];
        this.businessUnit = (String)element[2];
        this.ncTypeRptTypeRelPk = (element[3] != null) ? ((Number)element[3]).longValue() : 0;
        this.ncRptIntExt = (String)element[4];
        this.allowReportNew = (String)element[5];
        this.allowReportSpr = (String)element[6];
        this.ncRptIntWpd = (String)element[7];
        this.ncRptIntWca = (String)element[8];
        this.ncRptIntWd = (String)element[9];
        this.ncRptIntWa = (String)element[10];
        this.ncRptIntWcl = (String)element[11];
        this.ncRptIntCls = (String)element[12];
        this.ncRptIntVd = (String)element[13];
        this.isNew = "F";
        this.isEdited = "F";
        this.isDelete = "F";

    }
    
    public GetNcTypeToNcProcessReportTypeDTO(String ncType, String businessUnit, String ncRptType, String ncRptIntExt, String allowReportNew, String allowReportSpr, String ncRptIntWpd, String ncRptIntWca, String ncRptIntWd, String ncRptIntWa, String ncRptIntWcl, String ncRptIntCls, String ncRptIntVd, long ncTypeRptTypeRelPk) {
        this.ncType = ncType;
        this.businessUnit = businessUnit;
        this.ncRptType = ncRptType;
        this.ncRptIntExt = ncRptIntExt;
        this.allowReportNew = allowReportNew;
        this.allowReportSpr = allowReportSpr;
        this.ncRptIntWpd = ncRptIntWpd;
        this.ncRptIntWca = ncRptIntWca;
        this.ncRptIntWd = ncRptIntWd;
        this.ncRptIntWa = ncRptIntWa;
        this.ncRptIntWcl = ncRptIntWcl;
        this.ncRptIntCls = ncRptIntCls;
        this.ncRptIntVd = ncRptIntVd;
        this.ncTypeRptTypeRelPk = ncTypeRptTypeRelPk;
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

    public String getNcRptIntWpd() {
        return ncRptIntWpd;
    }

    public void setNcRptIntWpd(String ncRptIntWpd) {
        this.ncRptIntWpd = ncRptIntWpd;
    }

    public String getNcRptIntWca() {
        return ncRptIntWca;
    }

    public void setNcRptIntWca(String ncRptIntWca) {
        this.ncRptIntWca = ncRptIntWca;
    }

    public String getNcRptIntWd() {
        return ncRptIntWd;
    }

    public void setNcRptIntWd(String ncRptIntWd) {
        this.ncRptIntWd = ncRptIntWd;
    }

    public String getNcRptIntWa() {
        return ncRptIntWa;
    }

    public void setNcRptIntWa(String ncRptIntWa) {
        this.ncRptIntWa = ncRptIntWa;
    }

    public String getNcRptIntWcl() {
        return ncRptIntWcl;
    }

    public void setNcRptIntWcl(String ncRptIntWcl) {
        this.ncRptIntWcl = ncRptIntWcl;
    }

    public String getNcRptIntCls() {
        return ncRptIntCls;
    }

    public void setNcRptIntCls(String ncRptIntCls) {
        this.ncRptIntCls = ncRptIntCls;
    }

    public String getNcRptIntVd() {
        return ncRptIntVd;
    }

    public void setNcRptIntVd(String ncRptIntVd) {
        this.ncRptIntVd = ncRptIntVd;
    }
    
    
}
