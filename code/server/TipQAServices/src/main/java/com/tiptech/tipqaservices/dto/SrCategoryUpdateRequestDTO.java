// LINT_TAG 7BC76D4B166FD55C0DF735CF59BA4FB53048A91BEC982BA22AB0DED256B7DBCF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrDelScale;
import com.tiptech.tipqadatamodel.domain.SrNcScale;
import com.tiptech.tipqadatamodel.domain.SrPoScale;
import com.tiptech.tipqadatamodel.domain.SrQicWeights;
import java.math.BigDecimal;
import java.math.BigInteger;
import java.util.List;

public class SrCategoryUpdateRequestDTO {

    //common
    private String businessUnit;
    private String loginId;
    private boolean isCategoryCreating;
    private boolean isCategoryUpdating;
    private boolean isCategoryDeleting;
    private boolean isRecScaleUpdating;
    private boolean isNcScaleUpdating;
    private boolean isPoScaleUpdating;
    private boolean isQicWeightsUpdating;
    private boolean isCommentsUpdating;
    //General
    private String srCategory;
    private String srCategoryDesc;
    private String calcActiveOrCal;
    private Long dormantInactiveMonths;
    private String srCertFromSmPn;      //Evaluate certificate value from..      
    private BigDecimal certCreditAmount;   //Dollar amount 
    private Long certCreditPercnt;      //Percentage
    private String bidcalcUseRate;  //Use Rating of
    private String useInSkipLot;
    private boolean updatePnCert;
    private boolean setResetCategoryForSkipLot;
    private String setOrResetFlag;
    private Long skipLotRequiredRating;
    private String skipLotUseRating;    //Use rating of
    private Long skipFrequency;     //Skip lots
    private Long qualLotsReq;
    private Long overrideDays;
    private String lowRatingDisableSkipLot;
    private String lowRatingResetQualLots;
    private long srCategoryRev;
    private String carryoverForNoActiv;
    private long valueForNoActiv;
    private String carryoverForNoRecpt;
    private long valueForNoRecpt;
    private String integrateSmPartStatusDm;
    //Corrective Action
    private BigDecimal caPoints;
    private BigDecimal caLatePoints;
    private BigDecimal caLateFlwPnts;   //late action point
    private String includeLateTasks;
     private String caStatusRate;
     private String ncAllowNegative;
     private String caAllowNegative;
     private String useCaCcaCode;

    //Receiving
    private String winOrScaleDel;
    private String recPurchaseTypes;
    private Long earlyShipDays; //Receiving early ship days
    private Long lateShipDays;  //Receiving late ship days
    private String useRecDateScheduled;
    private String useRecDatePromised;
    private String useRecDateMRP;
    private String nullDateOntime;  //Receiving
    private List<SrDelScale> recDeliveryScale;
    private Long riWeightLots;  //Receiving Quality
    private Long riWeightPieces;    //Receiving Quality
    private Long riDelivPieces;     //Receiving Delivery
    private Long riDelivLots;      //Receiving Delivery
    private String qualUsesDateRec;
    private String useWorkDays;

    //Nonconformance
    List<SrNcScale> ncScale;
    private String useNcScales;
    private Long ncWeightPieces;
    private Long ncWeightLots;

    //Blended Rating
    private BigDecimal receivingDeliveryWeight;
    private BigDecimal poLineDeliveryWeight;
    private BigDecimal qualitativeAnalysisWeight;
    private BigDecimal QRiQual;   //riQualityWeight
    private BigDecimal finalNcRatingWeight;
    private BigDecimal QCa;     //Final CA rating weight
    private BigDecimal dpmoWeight;
    private BigDecimal RRiDel;    //receivingDeliveryWeightOverall
    private BigDecimal poLineDeliveryWeightOverall;
    private BigDecimal qualitativeAnalysisWeightOverall;
    private BigDecimal RRiQual;     //riQualityWeightOverall
    private BigDecimal finalNcRatingWeightOverall;
    private BigDecimal RCa;     //finalCaRatingWeightOverall
    private BigDecimal dpmoWeightOverall;

    //Validation
    private String pnValidate;
    private String capabilityValidate;
    private String vendorTypeValidate;
    private String commodityValidate;
    private String partStatusEffectiveFrom;
    private String partStatusEffectiveTo;
    private String parentVNumberValidate;
    private String surveyByValidate;

    //Report
    private String ratingAlertUser;
    private String alertUseRate;
    private BigDecimal alertRatingPercnt;
    private Long gblDlvrPrfmTrgt;
    private Long gblQltyPrfmTrgt;

    //PO
    private String poRateMethod;
    private String poPurchaseTypes;
    private Long poEarlyShipDays;
    private Long poLateShipDays;
    private String usePoDateScheduled;
    private String usePoDatePromised;
    private String usePoDateMRP;
    private String poNullDateOntime;
    private List<SrPoScale> poDelScale;

    //Qualitative
    private List<SrQicWeights> qicWeights;

    //Comments
    private Long commentsMtsn;
    private String commentsText;
    private Long attachmentGrp;

    //Supplier Master Address Tab
    private String defaultInternalContact1;
    private String defaultInternalContact2;

    private String includeDpmoCalc;

    private String alwNcpcsGtNcqty;

    //Lock fields
    private String lockParentVNumberFld;

    public String getIncludeDpmoCalc() {
        return includeDpmoCalc;
    }

    public void setIncludeDpmoCalc(String includeDpmoCalc) {
        this.includeDpmoCalc = includeDpmoCalc;
    }

    public String getCarryoverForNoActiv() {
        return carryoverForNoActiv;
    }

    public void setCarryoverForNoActiv(String carryoverForNoActiv) {
        this.carryoverForNoActiv = carryoverForNoActiv;
    }

    public long getValueForNoActiv() {
        return valueForNoActiv;
    }

    public void setValueForNoActiv(long valueForNoActiv) {
        this.valueForNoActiv = valueForNoActiv;
    }

    public String getCarryoverForNoRecpt() {
        return carryoverForNoRecpt;
    }

    public void setCarryoverForNoRecpt(String carryoverForNoRecpt) {
        this.carryoverForNoRecpt = carryoverForNoRecpt;
    }

    public long getValueForNoRecpt() {
        return valueForNoRecpt;
    }

    public void setValueForNoRecpt(long valueForNoRecpt) {
        this.valueForNoRecpt = valueForNoRecpt;
    }

    public boolean isUpdatePnCert() {
        return updatePnCert;
    }

    public void setUpdatePnCert(boolean updatePnCert) {
        this.updatePnCert = updatePnCert;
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

    public String getCalcActiveOrCal() {
        return calcActiveOrCal;
    }

    public void setCalcActiveOrCal(String calcActiveOrCal) {
        this.calcActiveOrCal = calcActiveOrCal;
    }

    public Long getDormantInactiveMonths() {
        return dormantInactiveMonths;
    }

    public void setDormantInactiveMonths(Long dormantInactiveMonths) {
        this.dormantInactiveMonths = dormantInactiveMonths;
    }

    public String getSrCertFromSmPn() {
        return srCertFromSmPn;
    }

    public void setSrCertFromSmPn(String srCertFromSmPn) {
        this.srCertFromSmPn = srCertFromSmPn;
    }

    public BigDecimal getCertCreditAmount() {
        return certCreditAmount;
    }

    public void setCertCreditAmount(BigDecimal certCreditAmount) {
        this.certCreditAmount = certCreditAmount;
    }

    public Long getCertCreditPercnt() {
        return certCreditPercnt;
    }

    public void setCertCreditPercnt(Long certCreditPercnt) {
        this.certCreditPercnt = certCreditPercnt;
    }

    public String getBidcalcUseRate() {
        return bidcalcUseRate;
    }

    public void setBidcalcUseRate(String bidcalcUseRate) {
        this.bidcalcUseRate = bidcalcUseRate;
    }

    public String getUseInSkipLot() {
        return useInSkipLot;
    }

    public void setUseInSkipLot(String useInSkipLot) {
        this.useInSkipLot = useInSkipLot;
    }

    public Long getSkipLotRequiredRating() {
        return skipLotRequiredRating;
    }

    public void setSkipLotRequiredRating(Long skipLotRequiredRating) {
        this.skipLotRequiredRating = skipLotRequiredRating;
    }

    public String getSkipLotUseRating() {
        return skipLotUseRating;
    }

    public void setSkipLotUseRating(String skipLotUseRating) {
        this.skipLotUseRating = skipLotUseRating;
    }

    public Long getSkipFrequency() {
        return skipFrequency;
    }

    public void setSkipFrequency(Long skipFrequency) {
        this.skipFrequency = skipFrequency;
    }

    public Long getQualLotsReq() {
        return qualLotsReq;
    }

    public void setQualLotsReq(Long qualLotsReq) {
        this.qualLotsReq = qualLotsReq;
    }

    public Long getOverrideDays() {
        return overrideDays;
    }

    public void setOverrideDays(Long overrideDays) {
        this.overrideDays = overrideDays;
    }

    public String getLowRatingDisableSkipLot() {
        return lowRatingDisableSkipLot;
    }

    public void setLowRatingDisableSkipLot(String lowRatingDisableSkipLot) {
        this.lowRatingDisableSkipLot = lowRatingDisableSkipLot;
    }

    public String getLowRatingResetQualLots() {
        return lowRatingResetQualLots;
    }

    public void setLowRatingResetQualLots(String lowRatingResetQualLots) {
        this.lowRatingResetQualLots = lowRatingResetQualLots;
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

    public void setCaLatePoints(BigDecimal caLatePoints) {
        this.caLatePoints = caLatePoints;
    }

    public BigDecimal getCaLateFlwPnts() {
        return caLateFlwPnts;
    }

    public void setCaLateFlwPnts(BigDecimal caLateFlwPnts) {
        this.caLateFlwPnts = caLateFlwPnts;
    }

    public String getIncludeLateTasks() {
        return includeLateTasks;
    }

    public void setIncludeLateTasks(String includeLateTasks) {
        this.includeLateTasks = includeLateTasks;
    }

    public String getCaStatusRate() {
        return caStatusRate;
    }

    public void setCaStatusRate(String caStatusRate) {
        this.caStatusRate = caStatusRate;
    }

    public String getWinOrScaleDel() {
        return winOrScaleDel;
    }

    public void setWinOrScaleDel(String winOrScaleDel) {
        this.winOrScaleDel = winOrScaleDel;
    }

    public String getRecPurchaseTypes() {
        return recPurchaseTypes;
    }

    public void setRecPurchaseTypes(String recPurchaseTypes) {
        this.recPurchaseTypes = recPurchaseTypes;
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

    public String getNullDateOntime() {
        return nullDateOntime;
    }

    public void setNullDateOntime(String nullDateOntime) {
        this.nullDateOntime = nullDateOntime;
    }

    public List<SrDelScale> getRecDeliveryScale() {
        return recDeliveryScale;
    }

    public void setRecDeliveryScale(List<SrDelScale> recDeliveryScale) {
        this.recDeliveryScale = recDeliveryScale;
    }

    public Long getRiWeightLots() {
        return riWeightLots == null ? 0 : riWeightLots;
    }

    public void setRiWeightLots(Long riWeightLots) {
        this.riWeightLots = riWeightLots;
    }

    public Long getRiWeightPieces() {
        return riWeightPieces == null ? 0 : riWeightPieces;
    }

    public void setRiWeightPieces(Long riWeightPieces) {
        this.riWeightPieces = riWeightPieces;
    }

    public Long getRiDelivPieces() {
        return riDelivPieces == null ? 0 : riDelivPieces;
    }

    public void setRiDelivPieces(Long riDelivPieces) {
        this.riDelivPieces = riDelivPieces;
    }

    public Long getRiDelivLots() {
        return riDelivLots == null ? 0 : riDelivLots;
    }

    public void setRiDelivLots(Long riDelivLots) {
        this.riDelivLots = riDelivLots;
    }

    public List<SrNcScale> getNcScale() {
        return ncScale;
    }

    public void setNcScale(List<SrNcScale> ncScale) {
        this.ncScale = ncScale;
    }

    public String getUseNcScales() {
        return useNcScales;
    }

    public void setUseNcScales(String useNcScales) {
        this.useNcScales = useNcScales;
    }

    public Long getNcWeightPieces() {
        return ncWeightPieces == null ? 0 : ncWeightPieces;
    }

    public void setNcWeightPieces(Long ncWeightPieces) {
        this.ncWeightPieces = ncWeightPieces;
    }

    public Long getNcWeightLots() {
        return ncWeightLots == null ? 0 : ncWeightLots;
    }

    public void setNcWeightLots(Long ncWeightLots) {
        this.ncWeightLots = ncWeightLots;
    }

    public BigDecimal getReceivingDeliveryWeight() {
        return receivingDeliveryWeight == null ? new BigDecimal(BigInteger.ZERO) : receivingDeliveryWeight;
    }

    public void setReceivingDeliveryWeight(BigDecimal receivingDeliveryWeight) {
        this.receivingDeliveryWeight = receivingDeliveryWeight;
    }

    public BigDecimal getPoLineDeliveryWeight() {
        return poLineDeliveryWeight == null ? new BigDecimal(BigInteger.ZERO) : poLineDeliveryWeight;
    }

    public void setPoLineDeliveryWeight(BigDecimal poLineDeliveryWeight) {
        this.poLineDeliveryWeight = poLineDeliveryWeight;
    }

    public BigDecimal getQualitativeAnalysisWeight() {
        return qualitativeAnalysisWeight == null ? new BigDecimal(BigInteger.ZERO) : qualitativeAnalysisWeight;
    }

    public void setQualitativeAnalysisWeight(BigDecimal qualitativeAnalysisWeight) {
        this.qualitativeAnalysisWeight = qualitativeAnalysisWeight;
    }

    public BigDecimal getQRiQual() {
        return QRiQual == null ? new BigDecimal(BigInteger.ZERO) : QRiQual;
    }

    public void setQRiQual(BigDecimal QRiQual) {
        this.QRiQual = QRiQual;
    }

    public BigDecimal getFinalNcRatingWeight() {
        return finalNcRatingWeight == null ? new BigDecimal(BigInteger.ZERO) : finalNcRatingWeight;
    }

    public void setFinalNcRatingWeight(BigDecimal finalNcRatingWeight) {
        this.finalNcRatingWeight = finalNcRatingWeight;
    }

    public BigDecimal getQCa() {
        return QCa == null ? new BigDecimal(BigInteger.ZERO) : QCa;
    }

    public void setQCa(BigDecimal QCa) {
        this.QCa = QCa;
    }

    public BigDecimal getDpmoWeight() {
        return dpmoWeight == null ? new BigDecimal(BigInteger.ZERO) : dpmoWeight;
    }

    public void setDpmoWeight(BigDecimal dpmoWeight) {
        this.dpmoWeight = dpmoWeight;
    }

    public BigDecimal getRRiDel() {
        return RRiDel == null ? new BigDecimal(BigInteger.ZERO) : RRiDel;
    }

    public void setRRiDel(BigDecimal RRiDel) {
        this.RRiDel = RRiDel;
    }

    public BigDecimal getPoLineDeliveryWeightOverall() {
        return poLineDeliveryWeightOverall == null ? new BigDecimal(BigInteger.ZERO) : poLineDeliveryWeightOverall;
    }

    public void setPoLineDeliveryWeightOverall(BigDecimal poLineDeliveryWeightOverall) {
        this.poLineDeliveryWeightOverall = poLineDeliveryWeightOverall;
    }

    public BigDecimal getQualitativeAnalysisWeightOverall() {
        return qualitativeAnalysisWeightOverall == null ? new BigDecimal(BigInteger.ZERO) : qualitativeAnalysisWeightOverall;
    }

    public void setQualitativeAnalysisWeightOverall(BigDecimal qualitativeAnalysisWeightOverall) {
        this.qualitativeAnalysisWeightOverall = qualitativeAnalysisWeightOverall;
    }

    public BigDecimal getRRiQual() {
        return RRiQual == null ? new BigDecimal(BigInteger.ZERO) : RRiQual;
    }

    public void setRRiQual(BigDecimal RRiQual) {
        this.RRiQual = RRiQual;
    }

    public BigDecimal getFinalNcRatingWeightOverall() {
        return finalNcRatingWeightOverall == null ? new BigDecimal(BigInteger.ZERO) : finalNcRatingWeightOverall;
    }

    public void setFinalNcRatingWeightOverall(BigDecimal finalNcRatingWeightOverall) {
        this.finalNcRatingWeightOverall = finalNcRatingWeightOverall;
    }

    public BigDecimal getRCa() {
        return RCa == null ? new BigDecimal(BigInteger.ZERO) : RCa;
    }

    public void setRCa(BigDecimal RCa) {
        this.RCa = RCa;
    }

    public BigDecimal getDpmoWeightOverall() {
        return dpmoWeightOverall == null ? new BigDecimal(BigInteger.ZERO) : dpmoWeightOverall;
    }

    public void setDpmoWeightOverall(BigDecimal dpmoWeightOverall) {
        this.dpmoWeightOverall = dpmoWeightOverall;
    }

    public String getPnValidate() {
        return pnValidate;
    }

    public void setPnValidate(String pnValidate) {
        this.pnValidate = pnValidate;
    }

    public String getCapabilityValidate() {
        return capabilityValidate;
    }

    public void setCapabilityValidate(String capabilityValidate) {
        this.capabilityValidate = capabilityValidate;
    }

    public String getVendorTypeValidate() {
        return vendorTypeValidate;
    }

    public void setVendorTypeValidate(String vendorTypeValidate) {
        this.vendorTypeValidate = vendorTypeValidate;
    }

    public String getCommodityValidate() {
        return commodityValidate;
    }

    public void setCommodityValidate(String commodityValidate) {
        this.commodityValidate = commodityValidate;
    }

    public String getPartStatusEffectiveFrom() {
        return partStatusEffectiveFrom;
    }

    public void setPartStatusEffectiveFrom(String partStatusEffectiveFrom) {
        this.partStatusEffectiveFrom = partStatusEffectiveFrom;
    }

    public String getPartStatusEffectiveTo() {
        return partStatusEffectiveTo;
    }

    public void setPartStatusEffectiveTo(String partStatusEffectiveTo) {
        this.partStatusEffectiveTo = partStatusEffectiveTo;
    }

    public String getRatingAlertUser() {
        return ratingAlertUser;
    }

    public void setRatingAlertUser(String ratingAlertUser) {
        this.ratingAlertUser = ratingAlertUser;
    }

    public String getAlertUseRate() {
        return alertUseRate;
    }

    public void setAlertUseRate(String alertUseRate) {
        this.alertUseRate = alertUseRate;
    }

    public BigDecimal getAlertRatingPercnt() {
        return alertRatingPercnt;
    }

    public void setAlertRatingPercnt(BigDecimal alertRatingPercnt) {
        this.alertRatingPercnt = alertRatingPercnt;
    }

    public Long getGblDlvrPrfmTrgt() {
        return gblDlvrPrfmTrgt;
    }

    public void setGblDlvrPrfmTrgt(Long gblDlvrPrfmTrgt) {
        this.gblDlvrPrfmTrgt = gblDlvrPrfmTrgt;
    }

    public Long getGblQltyPrfmTrgt() {
        return gblQltyPrfmTrgt;
    }

    public void setGblQltyPrfmTrgt(Long gblQltyPrfmTrgt) {
        this.gblQltyPrfmTrgt = gblQltyPrfmTrgt;
    }

    public String getPoRateMethod() {
        return poRateMethod;
    }

    public void setPoRateMethod(String poRateMethod) {
        this.poRateMethod = poRateMethod;
    }

    public String getPoPurchaseTypes() {
        return poPurchaseTypes;
    }

    public void setPoPurchaseTypes(String poPurchaseTypes) {
        this.poPurchaseTypes = poPurchaseTypes;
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

    public String getPoNullDateOntime() {
        return poNullDateOntime;
    }

    public void setPoNullDateOntime(String poNullDateOntime) {
        this.poNullDateOntime = poNullDateOntime;
    }

    public List<SrPoScale> getPoDelScale() {
        return poDelScale;
    }

    public void setPoDelScale(List<SrPoScale> poDelScale) {
        this.poDelScale = poDelScale;
    }

    public List<SrQicWeights> getQicWeights() {
        return qicWeights;
    }

    public void setQicWeights(List<SrQicWeights> qicWeights) {
        this.qicWeights = qicWeights;
    }

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public boolean getIsCategoryCreating() {
        return isCategoryCreating;
    }

    public void setIsCategoryCreating(boolean isCategoryCreating) {
        this.isCategoryCreating = isCategoryCreating;
    }

    public boolean getIsCategoryUpdating() {
        return isCategoryUpdating;
    }

    public void setIsCategoryUpdating(boolean isCategoryUpdating) {
        this.isCategoryUpdating = isCategoryUpdating;
    }

    public boolean isIsRecScaleUpdating() {
        return isRecScaleUpdating;
    }

    public void setIsRecScaleUpdating(boolean isRecScaleUpdating) {
        this.isRecScaleUpdating = isRecScaleUpdating;
    }

    public boolean isIsNcScaleUpdating() {
        return isNcScaleUpdating;
    }

    public void setIsNcScaleUpdating(boolean isNcScaleUpdating) {
        this.isNcScaleUpdating = isNcScaleUpdating;
    }

    public boolean isIsPoScaleUpdating() {
        return isPoScaleUpdating;
    }

    public void setIsPoScaleUpdating(boolean isPoScaleUpdating) {
        this.isPoScaleUpdating = isPoScaleUpdating;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getSrCategoryRev() {
        return srCategoryRev;
    }

    public void setSrCategoryRev(long srCategoryRev) {
        this.srCategoryRev = srCategoryRev;
    }

    public boolean isSetResetCategoryForSkipLot() {
        return setResetCategoryForSkipLot;
    }

    public void setSetResetCategoryForSkipLot(boolean setResetCategoryForSkipLot) {
        this.setResetCategoryForSkipLot = setResetCategoryForSkipLot;
    }

    public String getSetOrResetFlag() {
        return setOrResetFlag;
    }

    public void setSetOrResetFlag(String setOrResetFlag) {
        this.setOrResetFlag = setOrResetFlag;
    }

    public boolean isIsCategoryDeleting() {
        return isCategoryDeleting;
    }

    public void setIsCategoryDeleting(boolean isCategoryDeleting) {
        this.isCategoryDeleting = isCategoryDeleting;
    }

    public boolean isIsQicWeightsUpdating() {
        return isQicWeightsUpdating;
    }

    public void setIsQicWeightsUpdating(boolean isQicWeightsUpdating) {
        this.isQicWeightsUpdating = isQicWeightsUpdating;
    }

    public boolean isIsCommentsUpdating() {
        return isCommentsUpdating;
    }

    public void setIsCommentsUpdating(boolean isCommentsUpdating) {
        this.isCommentsUpdating = isCommentsUpdating;
    }

    public String getDefaultInternalContact1() {
        return defaultInternalContact1;
    }

    public void setDefaultInternalContact1(String defaultInternalContact1) {
        this.defaultInternalContact1 = defaultInternalContact1;
    }

    public String getDefaultInternalContact2() {
        return defaultInternalContact2;
    }

    public void setDefaultInternalContact2(String defaultInternalContact2) {
        this.defaultInternalContact2 = defaultInternalContact2;
    }

    public String getQualUsesDateRec() {
        return qualUsesDateRec;
    }

    public void setQualUsesDateRec(String qualUsesDateRec) {
        this.qualUsesDateRec = qualUsesDateRec;
    }

    public String getUseWorkDays() {
        return useWorkDays;
    }

    public void setUseWorkDays(String useWorkDays) {
        this.useWorkDays = useWorkDays;
    }

    public String getAlwNcpcsGtNcqty() {
        return alwNcpcsGtNcqty;
    }

    public void setAlwNcpcsGtNcqty(String alwNcpcsGtNcqty) {
        this.alwNcpcsGtNcqty = alwNcpcsGtNcqty;
    }

    public String getParentVNumberValidate() {
        return parentVNumberValidate;
    }

    public void setParentVNumberValidate(String parentVNumberValidate) {
        this.parentVNumberValidate = parentVNumberValidate;
    }

    public String getLockParentVNumberFld() {
        return lockParentVNumberFld;
    }

    public void setLockParentVNumberFld(String lockParentVNumberFld) {
        this.lockParentVNumberFld = lockParentVNumberFld;
    }

    public String getNcAllowNegative() {
        return ncAllowNegative;
    }

    public void setNcAllowNegative(String ncAllowNegative) {
        this.ncAllowNegative = ncAllowNegative;
    }

    public String getCaAllowNegative() {
        return caAllowNegative;
    }

    public void setCaAllowNegative(String caAllowNegative) {
        this.caAllowNegative = caAllowNegative;
    }

    public String getIntegrateSmPartStatusDm() {
        return integrateSmPartStatusDm;
    }

    public void setIntegrateSmPartStatusDm(String integrateSmPartStatusDm) {
        this.integrateSmPartStatusDm = integrateSmPartStatusDm;
    }

    public String getUseCaCcaCode() {
        return useCaCcaCode;
    }

    public void setUseCaCcaCode(String useCaCcaCode) {
        this.useCaCcaCode = useCaCcaCode;
    }

    public String getSurveyByValidate() {
        return surveyByValidate;
    }

    public void setSurveyByValidate(String surveyByValidate) {
        this.surveyByValidate = surveyByValidate;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getSrCategory() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSr Category : " + getSrCategory();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
