// LINT_TAG F5827F1EC47B7362DF315B9ECF901FF3AC7A077345ECA5C936994FC4153A90FE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Correct;

/**
 *
 * @author Anand
 */
public class CaCreateOrUpdateRequestDTO {

    //common
    private String loginId;
    private boolean isCaCreating;
    private boolean isCaUpdating;
    private boolean isCaDeleting;
    private boolean userAcceptedAllWarnings;
    private String businessUnit;
    private Correct correct;
    private String followupText;
    private String effectivenessText;
    private String dateExtendedComments;

    public CaCreateOrUpdateRequestDTO(String loginId, boolean isCaCreating, boolean isCaUpdating, boolean isCaDeleting, boolean userAcceptedAllWarnings, String businessUnit, Correct correct) {
        this.loginId = loginId;
        this.isCaCreating = isCaCreating;
        this.isCaUpdating = isCaUpdating;
        this.isCaDeleting = isCaDeleting;
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
        this.businessUnit = businessUnit;
        this.correct = correct;
    }

    public CaCreateOrUpdateRequestDTO() {
    }
    
//    private long typeRev;
//    private String modLinkFrom;
//    private Long modLinkSn;
//    private long casn;
//    private String businessUnit;
//    private String caSummary;
//    private String caPn;
//    private String caPo;
//    private String caPnRev;
//    //Part Description
//    private Long caLn;
//    private Long releaseNum;
//    private String mfgPartNumber;
//    private String caCommodity;
//    private String caSupPn;
//    private BigDecimal caLotQty;
//    private BigDecimal caQtyInsp;
//    private BigDecimal caQtyNc;
//    @JsonSerialize(using = JsonDateSerializer.class)
//    @JsonDeserialize(using = JsonDateDeserializer.class)
//    private Date dateIdentified;
//    @JsonSerialize(using = JsonDateSerializer.class)
//    @JsonDeserialize(using = JsonDateDeserializer.class)
//    private Date caDateReq;
//    private String caDrawNum;
//    private String caBuyer;
//    @JsonSerialize(using = JsonDateSerializer.class)
//    @JsonDeserialize(using = JsonDateDeserializer.class)
//    private Date dateResponseReceived;
//    private String caDrawRev;
//    private String caInspector;
//    @JsonSerialize(using = JsonDateSerializer.class)
//    @JsonDeserialize(using = JsonDateDeserializer.class)
//    private Date caExtension;
//    private String caPartCriticality;
//    private String caType;
//    private String caSupplier;
//    private String siteCode;
//    private String caRev;
//    private String caWhoResp;
//    private String caLocation;
//    private String caFactoryCode;
//    private String fracasIdentifier;
//    private String caProject;
//    private String caProgramCode;
//
//    //followup request
//    @JsonSerialize(using = JsonDateSerializer.class)
//    @JsonDeserialize(using = JsonDateDeserializer.class)
//    private Date caFlwActionDue;
//    private String caFlwOk;
//    private String caFlwWho;
//    @JsonSerialize(using = JsonDateSerializer.class)
//    @JsonDeserialize(using = JsonDateDeserializer.class)
//    private Date caFlwDate;
//    private BigDecimal caReinOh;
//    private BigDecimal caReinAcc;
//    private BigDecimal caReinDiscr;
//    @JsonSerialize(using = JsonDateSerializer.class)
//    @JsonDeserialize(using = JsonDateDeserializer.class)
//    private Date caDateEff;
//    private BigDecimal caEffectQty;
//    private String caEffectUnit;
//    private String pcaVerifiedBy;
//    @JsonSerialize(using = JsonDateSerializer.class)
//    @JsonDeserialize(using = JsonDateDeserializer.class)
//    private Date datePcaVerified;
//    private String pcaEffectivityVerified;
//    @JsonSerialize(using = JsonDateSerializer.class)
//    @JsonDeserialize(using = JsonDateDeserializer.class)
//    private Date dateEffectVerified;
//    private String effectVerifiedBy;
//    private String effectVerified;
//    private Long effectMtsn;
//    private long effectAttachmentGrp;
//    private String isEffectTextRevised;
//    private String isEffectAttachmentRevised;
//    private Long followupMtsn;
//    private long attachGrpFlw;
//    private String isFollowupTextRevised;
//    private String isFollowupAttachmentRevised;
//    private String followupText;
//    private String effectivenessText;
//    private String workCenter;
//
//    public String getModLinkFrom() {
//        return modLinkFrom;
//    }
//
//    public void setModLinkFrom(String modLinkFrom) {
//        this.modLinkFrom = modLinkFrom;
//    }
//
//    public Long getModLinkSn() {
//        return modLinkSn;
//    }
//
//    public void setModLinkSn(Long modLinkSn) {
//        this.modLinkSn = modLinkSn;
//    }
//
//    public long getTypeRev() {
//        return typeRev;
//    }
//
//    public void setTypeRev(long typeRev) {
//        this.typeRev = typeRev;
//    }
//
//    public String getCaWhoResp() {
//        return caWhoResp;
//    }
//
//    public void setCaWhoResp(String caWhoResp) {
//        this.caWhoResp = caWhoResp;
//    }
//
//    public long getCasn() {
//        return casn;
//    }
//
//    public void setCasn(long casn) {
//        this.casn = casn;
//    }
//
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsCaCreating() {
        return isCaCreating;
    }

    public void setIsCaCreating(boolean isCaCreating) {
        this.isCaCreating = isCaCreating;
    }

    public boolean isIsCaUpdating() {
        return isCaUpdating;
    }

    public void setIsCaUpdating(boolean isCaUpdating) {
        this.isCaUpdating = isCaUpdating;
    }

    public boolean isIsCaDeleting() {
        return isCaDeleting;
    }

    public void setIsCaDeleting(boolean isCaDeleting) {
        this.isCaDeleting = isCaDeleting;
    }

    public boolean getUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
    public Correct getCorrect() {
        return correct;
    }

    public void setCorrect(Correct correct) {
        this.correct = correct;
    }    
    
    public String getFollowupText() {
        return followupText;
    }

    public void setFollowupText(String followupText) {
        this.followupText = followupText;
    }

    public String getEffectivenessText() {
        return effectivenessText;
    }

    public void setEffectivenessText(String effectivenessText) {
        this.effectivenessText = effectivenessText;
    }
    
//
//    public String getCaRev() {
//        return caRev;
//    }
//
//    public void setCaRev(String caRev) {
//        this.caRev = caRev;
//    }
//
//    public String getCaType() {
//        return caType;
//    }
//
//    public void setCaType(String caType) {
//        this.caType = caType;
//    }
//
//    public String getCaSupplier() {
//        return caSupplier;
//    }
//
//    public void setCaSupplier(String caSupplier) {
//        this.caSupplier = caSupplier;
//    }
//
//    public Long getCaLn() {
//        return caLn;
//    }
//
//    public void setCaLn(Long caLn) {
//        this.caLn = caLn;
//    }
//
//    public Long getReleaseNum() {
//        return releaseNum;
//    }
//
//    public void setReleaseNum(Long releaseNum) {
//        this.releaseNum = releaseNum;
//    }
//
//    public BigDecimal getCaLotQty() {
//        return caLotQty;
//    }
//
//    public void setCaLotQty(BigDecimal caLotQty) {
//        this.caLotQty = caLotQty;
//    }
//
//    public BigDecimal getCaQtyInsp() {
//        return caQtyInsp;
//    }
//
//    public void setCaQtyInsp(BigDecimal caQtyInsp) {
//        this.caQtyInsp = caQtyInsp;
//    }
//
//    public BigDecimal getCaQtyNc() {
//        return caQtyNc;
//    }
//
//    public void setCaQtyNc(BigDecimal caQtyNc) {
//        this.caQtyNc = caQtyNc;
//    }
//
//    public Date getDateIdentified() {
//        return dateIdentified;
//    }
//
//    public void setDateIdentified(Date dateIdentified) {
//        this.dateIdentified = dateIdentified;
//    }
//
//    public Date getCaDateReq() {
//        return caDateReq;
//    }
//
//    public void setCaDateReq(Date caDateReq) {
//        this.caDateReq = caDateReq;
//    }
//
//    public String getCaDrawNum() {
//        return caDrawNum;
//    }
//
//    public void setCaDrawNum(String caDrawNum) {
//        this.caDrawNum = caDrawNum;
//    }
//
//    public String getCaBuyer() {
//        return caBuyer;
//    }
//
//    public void setCaBuyer(String caBuyer) {
//        this.caBuyer = caBuyer;
//    }
//
//    public Date getDateResponseReceived() {
//        return dateResponseReceived;
//    }
//
//    public void setDateResponseReceived(Date dateResponseReceived) {
//        this.dateResponseReceived = dateResponseReceived;
//    }
//
//    public String getCaDrawRev() {
//        return caDrawRev;
//    }
//
//    public void setCaDrawRev(String caDrawRev) {
//        this.caDrawRev = caDrawRev;
//    }
//
//    public String getCaInspector() {
//        return caInspector;
//    }
//
//    public void setCaInspector(String caInspector) {
//        this.caInspector = caInspector;
//    }
//
//    public Date getCaExtension() {
//        return caExtension;
//    }
//
//    public void setCaExtension(Date caExtension) {
//        this.caExtension = caExtension;
//    }
//
//    public String getCaPartCriticality() {
//        return caPartCriticality;
//    }
//
//    public void setCaPartCriticality(String caPartCriticality) {
//        this.caPartCriticality = caPartCriticality;
//    }
//
//    public String getCaSupPn() {
//        return caSupPn;
//    }
//
//    public void setCaSupPn(String caSupPn) {
//        this.caSupPn = caSupPn;
//    }
//
//    public String getCaSummary() {
//        return caSummary;
//    }
//
//    public void setCaSummary(String caSummary) {
//        this.caSummary = caSummary;
//    }
//
//    public String getCaPn() {
//        return caPn;
//    }
//
//    public void setCaPn(String caPn) {
//        this.caPn = caPn;
//    }
//
//    public String getCaPo() {
//        return caPo;
//    }
//
//    public void setCaPo(String caPo) {
//        this.caPo = caPo;
//    }
//
//    public String getCaPnRev() {
//        return caPnRev;
//    }
//
//    public void setCaPnRev(String caPnRev) {
//        this.caPnRev = caPnRev;
//    }
//
//    public String getMfgPartNumber() {
//        return mfgPartNumber;
//    }
//
//    public void setMfgPartNumber(String mfgPartNumber) {
//        this.mfgPartNumber = mfgPartNumber;
//    }
//
//    public String getCaCommodity() {
//        return caCommodity;
//    }
//
//    public void setCaCommodity(String caCommodity) {
//        this.caCommodity = caCommodity;
//    }
//
//    public Date getCaDateEff() {
//        return caDateEff;
//    }
//
//    public void setCaDateEff(Date caDateEff) {
//        this.caDateEff = caDateEff;
//    }
//
//    public Date getCaFlwActionDue() {
//        return caFlwActionDue;
//    }
//
//    public void setCaFlwActionDue(Date caFlwActionDue) {
//        this.caFlwActionDue = caFlwActionDue;
//    }
//
//    public String getCaFlwOk() {
//        return caFlwOk;
//    }
//
//    public void setCaFlwOk(String caFlwOk) {
//        this.caFlwOk = caFlwOk;
//    }
//
//    public String getCaFlwWho() {
//        return caFlwWho;
//    }
//
//    public void setCaFlwWho(String caFlwWho) {
//        this.caFlwWho = caFlwWho;
//    }
//
//    public Date getCaFlwDate() {
//        return caFlwDate;
//    }
//
//    public void setCaFlwDate(Date caFlwDate) {
//        this.caFlwDate = caFlwDate;
//    }
//
//    public BigDecimal getCaReinOh() {
//        return caReinOh;
//    }
//
//    public void setCaReinOh(BigDecimal caReinOh) {
//        this.caReinOh = caReinOh;
//    }
//
//    public BigDecimal getCaReinAcc() {
//        return caReinAcc;
//    }
//
//    public void setCaReinAcc(BigDecimal caReinAcc) {
//        this.caReinAcc = caReinAcc;
//    }
//
//    public BigDecimal getCaReinDiscr() {
//        return caReinDiscr;
//    }
//
//    public void setCaReinDiscr(BigDecimal caReinDiscr) {
//        this.caReinDiscr = caReinDiscr;
//    }
//
//    public BigDecimal getCaEffectQty() {
//        return caEffectQty;
//    }
//
//    public void setCaEffectQty(BigDecimal caEffectQty) {
//        this.caEffectQty = caEffectQty;
//    }
//
//    public String getCaEffectUnit() {
//        return caEffectUnit;
//    }
//
//    public void setCaEffectUnit(String caEffectUnit) {
//        this.caEffectUnit = caEffectUnit;
//    }
//
//    public String getPcaVerifiedBy() {
//        return pcaVerifiedBy;
//    }
//
//    public void setPcaVerifiedBy(String pcaVerifiedBy) {
//        this.pcaVerifiedBy = pcaVerifiedBy;
//    }
//
//    public Date getDatePcaVerified() {
//        return datePcaVerified;
//    }
//
//    public void setDatePcaVerified(Date datePcaVerified) {
//        this.datePcaVerified = datePcaVerified;
//    }
//
//    public String getPcaEffectivityVerified() {
//        return pcaEffectivityVerified;
//    }
//
//    public void setPcaEffectivityVerified(String pcaEffectivityVerified) {
//        this.pcaEffectivityVerified = pcaEffectivityVerified;
//    }
//
//    public Date getDateEffectVerified() {
//        return dateEffectVerified;
//    }
//
//    public void setDateEffectVerified(Date dateEffectVerified) {
//        this.dateEffectVerified = dateEffectVerified;
//    }
//
//    public String getEffectVerifiedBy() {
//        return effectVerifiedBy;
//    }
//
//    public void setEffectVerifiedBy(String effectVerifiedBy) {
//        this.effectVerifiedBy = effectVerifiedBy;
//    }
//
//    public String getEffectVerified() {
//        return effectVerified;
//    }
//
//    public void setEffectVerified(String effectVerified) {
//        this.effectVerified = effectVerified;
//    }
//
//    public Long getEffectMtsn() {
//        return effectMtsn;
//    }
//
//    public void setEffectMtsn(Long effectMtsn) {
//        this.effectMtsn = effectMtsn;
//    }
//
//    public long getEffectAttachmentGrp() {
//        return effectAttachmentGrp;
//    }
//
//    public void setEffectAttachmentGrp(long effectAttachmentGrp) {
//        this.effectAttachmentGrp = effectAttachmentGrp;
//    }
//
//    public String getIsEffectTextRevised() {
//        return isEffectTextRevised;
//    }
//
//    public void setIsEffectTextRevised(String isEffectTextRevised) {
//        this.isEffectTextRevised = isEffectTextRevised;
//    }
//
//    public String getIsEffectAttachmentRevised() {
//        return isEffectAttachmentRevised;
//    }
//
//    public void setIsEffectAttachmentRevised(String isEffectAttachmentRevised) {
//        this.isEffectAttachmentRevised = isEffectAttachmentRevised;
//    }
//
//    public Long getFollowupMtsn() {
//        return followupMtsn;
//    }
//
//    public void setFollowupMtsn(Long followupMtsn) {
//        this.followupMtsn = followupMtsn;
//    }
//
//    public String getIsFollowupTextRevised() {
//        return isFollowupTextRevised;
//    }
//
//    public void setIsFollowupTextRevised(String isFollowupTextRevised) {
//        this.isFollowupTextRevised = isFollowupTextRevised;
//    }
//
//    public String getIsFollowupAttachmentRevised() {
//        return isFollowupAttachmentRevised;
//    }
//
//    public void setIsFollowupAttachmentRevised(String isFollowupAttachmentRevised) {
//        this.isFollowupAttachmentRevised = isFollowupAttachmentRevised;
//    }
//
//
//    public long getAttachGrpFlw() {
//        return attachGrpFlw;
//    }
//
//    public void setAttachGrpFlw(long attachGrpFlw) {
//        this.attachGrpFlw = attachGrpFlw;
//    }
//
//    public String getSiteCode() {
//        return siteCode;
//    }
//
//    public void setSiteCode(String siteCode) {
//        this.siteCode = siteCode;
//    }
//
//    public String getCaLocation() {
//        return caLocation;
//    }
//
//    public void setCaLocation(String caLocation) {
//        this.caLocation = caLocation;
//    }
//
//    public String getCaFactoryCode() {
//        return caFactoryCode;
//    }
//
//    public void setCaFactoryCode(String caFactoryCode) {
//        this.caFactoryCode = caFactoryCode;
//    }
//
//    public String getFracasIdentifier() {
//        return fracasIdentifier;
//    }
//
//    public void setFracasIdentifier(String fracasIdentifier) {
//        this.fracasIdentifier = fracasIdentifier;
//    }
//
//    public String getCaProject() {
//        return caProject;
//    }
//
//    public void setCaProject(String caProject) {
//        this.caProject = caProject;
//    }
//
//    public String getCaProgramCode() {
//        return caProgramCode;
//    }
//
//    public void setCaProgramCode(String caProgramCode) {
//        this.caProgramCode = caProgramCode;
//    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "CA Create or Update request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    public String getDateExtendedComments() {
        return dateExtendedComments;
    }

    public void setDateExtendedComments(String dateExtendedComments) {
        this.dateExtendedComments = dateExtendedComments;
    }

    @Override
    public String toString() {
        return "CaCreateOrUpdateRequestDTO{" + "loginId=" + loginId + ", isCaCreating=" + isCaCreating + ", isCaUpdating=" + isCaUpdating + ", isCaDeleting=" + isCaDeleting + ", userAcceptedAllWarnings=" + userAcceptedAllWarnings + ", businessUnit=" + businessUnit + ", correct=" + correct + ", followupText=" + followupText + ", effectivenessText=" + effectivenessText + ", dateExtendedComments=" + dateExtendedComments + '}';
    }
    
    

}
