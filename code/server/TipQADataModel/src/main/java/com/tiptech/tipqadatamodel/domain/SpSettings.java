/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import java.util.List;

/**
 *
 * @author mob
 */
public class SpSettings {

    private long srSetupPk;
    private String businessUnit;
    private String srCategory;
    private String srCategoryDesc;
    private String RStatus;
    private long srCategoryRev;
    
    //RI Delivery
    private Long earlyShipDays;
    private Long lateShipDays;
    private String useRecDateScheduled;
    private String useRecDatePromised;
    private String useRecDateMRP;
    private String winOrScaleDel;
    private List<SrBaseScale> srRiScales;    

    //RI Quality
    private String qualUsesDateRec;
     
    //PO Delivery
    private Long poEarlyShipDays;
    private Long poLateShipDays;
    private String usePoDateScheduled;
    private String usePoDatePromised;
    private String usePoDateMRP;
    private String poRateMethod;
    private List<SrBaseScale> srPoScales;    
    //PO delivery scales for srCategory (SrPoScale)

    //CA
    private BigDecimal caPoints;  //Per Corrective Action
    private BigDecimal caLateFlwPnts;  //Per Late Action
    private String caIncludeLateTasks;  //Per Task Plan Late Action
    private BigDecimal caLatePoints;  //Per Late Response
    private String caAllowNegative;  //Treat Negative CA Rating....
    //private String caStatusRate;
     
    //NC
    private Long ncWeightLots;
    private Long ncWeightPieces;
    private List<SrBaseScale> srNcScales;    
    //NC delivery scales for srCategory (SrNcScale)

    
    public long getSrSetupPk() {
        return srSetupPk;
    }

    public void setSrSetupPk(long srSetupPk) {
        this.srSetupPk = srSetupPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public String getSrCategoryDesc() {
        return srCategoryDesc;
    }

    public void setSrCategoryDesc(String srCategoryDesc) {
        this.srCategoryDesc = srCategoryDesc;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public long getSrCategoryRev() {
        return srCategoryRev;
    }

    public void setSrCategoryRev(long srCategoryRev) {
        this.srCategoryRev = srCategoryRev;
    }

    public Long getEarlyShipDays() {
        return earlyShipDays;
    }

    public void setEarlyShipDays(Long earlyShipDays) {
        this.earlyShipDays = earlyShipDays;
    }

    public Long getLateShipDays() {
        return lateShipDays;
    }

    public void setLateShipDays(Long lateShipDays) {
        this.lateShipDays = lateShipDays;
    }

    public String getUseRecDateScheduled() {
        return useRecDateScheduled;
    }

    public void setUseRecDateScheduled(String useRecDateScheduled) {
        this.useRecDateScheduled = useRecDateScheduled;
    }

    public String getUseRecDatePromised() {
        return useRecDatePromised;
    }

    public void setUseRecDatePromised(String useRecDatePromised) {
        this.useRecDatePromised = useRecDatePromised;
    }

    public String getUseRecDateMRP() {
        return useRecDateMRP;
    }

    public void setUseRecDateMRP(String useRecDateMRP) {
        this.useRecDateMRP = useRecDateMRP;
    }

    public String getWinOrScaleDel() {
        return winOrScaleDel;
    }

    public void setWinOrScaleDel(String winOrScaleDel) {
        this.winOrScaleDel = winOrScaleDel;
    }

    public List<SrBaseScale> getSrRiScales() {
        return srRiScales;
    }

    public void setSrRiScales(List<SrBaseScale> srRiScales) {
        this.srRiScales = srRiScales;
    }

    public String getQualUsesDateRec() {
        return qualUsesDateRec;
    }

    public void setQualUsesDateRec(String qualUsesDateRec) {
        this.qualUsesDateRec = qualUsesDateRec;
    }

    public Long getPoEarlyShipDays() {
        return poEarlyShipDays;
    }

    public void setPoEarlyShipDays(Long poEarlyShipDays) {
        this.poEarlyShipDays = poEarlyShipDays;
    }

    public Long getPoLateShipDays() {
        return poLateShipDays;
    }

    public void setPoLateShipDays(Long poLateShipDays) {
        this.poLateShipDays = poLateShipDays;
    }

    public String getUsePoDateScheduled() {
        return usePoDateScheduled;
    }

    public void setUsePoDateScheduled(String usePoDateScheduled) {
        this.usePoDateScheduled = usePoDateScheduled;
    }

    public String getUsePoDatePromised() {
        return usePoDatePromised;
    }

    public void setUsePoDatePromised(String usePoDatePromised) {
        this.usePoDatePromised = usePoDatePromised;
    }

    public String getUsePoDateMRP() {
        return usePoDateMRP;
    }

    public void setUsePoDateMRP(String usePoDateMRP) {
        this.usePoDateMRP = usePoDateMRP;
    }

    public String getPoRateMethod() {
        return poRateMethod;
    }

    public void setPoRateMethod(String poRateMethod) {
        this.poRateMethod = poRateMethod;
    }

    public List<SrBaseScale> getSrPoScales() {
        return srPoScales;
    }

    public void setSrPoScales(List<SrBaseScale> srPoScales) {
        this.srPoScales = srPoScales;
    }
     
    public BigDecimal getCaPoints() {
        return caPoints;
    }

    public void setCaPoints(BigDecimal caPoints) {
        this.caPoints = caPoints;
    }

    public BigDecimal getCaLatePoints() {
        return caLatePoints;
    }

    public String getCaIncludeLateTasks() {
        return caIncludeLateTasks;
    }

    public void setCaIncludeLateTasks(String caIncludeLateTasks) {
        this.caIncludeLateTasks = caIncludeLateTasks;
    }

    public void setCaLatePoints(BigDecimal caLatePoints) {
        this.caLatePoints = caLatePoints;
    }

    public String getCaAllowNegative() {
        return caAllowNegative;
    }

    public void setCaAllowNegative(String caAllowNegative) {
        this.caAllowNegative = caAllowNegative;
    }

    public BigDecimal getCaLateFlwPnts() {
        return caLateFlwPnts;
    }

    public void setCaLateFlwPnts(BigDecimal caLateFlwPnts) {
        this.caLateFlwPnts = caLateFlwPnts;
    }

    public Long getNcWeightLots() {
        return ncWeightLots;
    }

    public void setNcWeightLots(Long ncWeightLots) {
        this.ncWeightLots = ncWeightLots;
    }

    public Long getNcWeightPieces() {
        return ncWeightPieces;
    }

    public void setNcWeightPieces(Long ncWeightPieces) {
        this.ncWeightPieces = ncWeightPieces;
    }

    public List<SrBaseScale> getSrNcScales() {
        return srNcScales;
    }

    public void setSrNcScales(List<SrBaseScale> srNcScales) {
        this.srNcScales = srNcScales;
    }
    
}
