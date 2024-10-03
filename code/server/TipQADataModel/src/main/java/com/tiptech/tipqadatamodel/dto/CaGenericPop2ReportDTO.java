package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaGenericPop2;
import com.tiptech.tipqadatamodel.interfaces.PopupReportData;

import java.text.SimpleDateFormat;

public class CaGenericPop2ReportDTO implements PopupReportData {

    private long caGenericPop2Pk;
    private long casn;
    private String caLetter;
    private String refDocNbr;
    private String dateFound;
    private String dateRespCmplt;
    private String dateFlwupCmplt;
    private String pointOfContact;
    private String flwupAuditor;
    private String custContact;
    private String chngDocNbr;
    private String chrgNbr;
    private String dateReqRelease;
    private String dateMfgRelease;
    private String startEffectivity;
    private String dateEngApproval;
    private String dateCustSubmit;
    private String dateCustDisp;
    private String dateDraftSubmit;
    private String dateAdvRelease;
    private String dateAttachment;
    private String refDoc1;
    private String chngDocStatus;
    private String newRevision;
    private String affectsIls;
    private String dateChngDocCmplt;
    private String refDoc2;
    private String businessUnit;
    private String changeDocStartDate;
    private String plannedDateEngApproval;
    private Long caLetterOrd;

    public CaGenericPop2ReportDTO() {
    }

    public CaGenericPop2ReportDTO(long caGenericPop2Pk, long casn, String caLetter, String businessUnit) {
        this.caGenericPop2Pk = caGenericPop2Pk;
        this.casn = casn;
        this.caLetter = caLetter;
        this.businessUnit = businessUnit;
    }
    public CaGenericPop2ReportDTO(CaGenericPop2 caGenericPop2) {
        this.caGenericPop2Pk = caGenericPop2.getCaGenericPop2Pk();
        this.casn = caGenericPop2.getCasn();
        this.caLetter = caGenericPop2.getCaLetter();
        this.refDocNbr = caGenericPop2.getRefDocNbr();
        this.dateFound = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateFound());
        this.dateRespCmplt = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateRespCmplt());
        this.dateFlwupCmplt = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateFlwupCmplt());
        this.pointOfContact = caGenericPop2.getPointOfContact();
        this.flwupAuditor = caGenericPop2.getFlwupAuditor();
        this.custContact = caGenericPop2.getCustContact();
        this.chngDocNbr = caGenericPop2.getChngDocNbr();
        this.chrgNbr = caGenericPop2.getChrgNbr();
        this.dateReqRelease = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateReqRelease());
        this.dateMfgRelease = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateMfgRelease());
        this.startEffectivity = caGenericPop2.getStartEffectivity();
        this.dateEngApproval = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateEngApproval());
        this.dateCustSubmit = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateCustSubmit());
        this.dateCustDisp = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateCustDisp());
        this.dateDraftSubmit = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateDraftSubmit());
        this.dateAdvRelease = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateAdvRelease());
        this.dateAttachment = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateAttachment());
        this.refDoc1 = caGenericPop2.getRefDoc1();
        this.chngDocStatus = caGenericPop2.getChngDocStatus();
        this.newRevision = caGenericPop2.getNewRevision();
        this.affectsIls = caGenericPop2.getAffectsIls();
        this.dateChngDocCmplt = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateChngDocCmplt());
        this.refDoc2 = caGenericPop2.getRefDoc2();
        this.businessUnit = caGenericPop2.getBusinessUnit();
        this.changeDocStartDate = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getChangeDocStartDate());
        this.plannedDateEngApproval = new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getPlannedDateEngApproval());
        this.caLetterOrd = caGenericPop2.getCaLetterOrd();
    }

    public long getCaGenericPop2Pk() {
        return this.caGenericPop2Pk;
    }

    public void setCaGenericPop2Pk(long caGenericPop2Pk) {
        this.caGenericPop2Pk = caGenericPop2Pk;
    }
    public long getCasn() {
        return this.casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }
    public String getCaLetter() {
        return this.caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }
    public String getRefDocNbr() {
        return this.refDocNbr;
    }

    public void setRefDocNbr(String refDocNbr) {
        this.refDocNbr = refDocNbr;
    }
    public String getDateFound() {
        return this.dateFound;
    }

    public void setDateFound(String dateFound) {
        this.dateFound = dateFound;
    }
    public String getDateRespCmplt() {
        return this.dateRespCmplt;
    }

    public void setDateRespCmplt(String dateRespCmplt) {
        this.dateRespCmplt = dateRespCmplt;
    }
    public String getDateFlwupCmplt() {
        return this.dateFlwupCmplt;
    }

    public void setDateFlwupCmplt(String dateFlwupCmplt) {
        this.dateFlwupCmplt = dateFlwupCmplt;
    }
    public String getPointOfContact() {
        return this.pointOfContact;
    }

    public void setPointOfContact(String pointOfContact) {
        this.pointOfContact = pointOfContact;
    }
    public String getFlwupAuditor() {
        return this.flwupAuditor;
    }

    public void setFlwupAuditor(String flwupAuditor) {
        this.flwupAuditor = flwupAuditor;
    }
    public String getCustContact() {
        return this.custContact;
    }

    public void setCustContact(String custContact) {
        this.custContact = custContact;
    }
    public String getChngDocNbr() {
        return this.chngDocNbr;
    }

    public void setChngDocNbr(String chngDocNbr) {
        this.chngDocNbr = chngDocNbr;
    }
    public String getChrgNbr() {
        return this.chrgNbr;
    }

    public void setChrgNbr(String chrgNbr) {
        this.chrgNbr = chrgNbr;
    }
    public String getDateReqRelease() {
        return this.dateReqRelease;
    }

    public void setDateReqRelease(String dateReqRelease) {
        this.dateReqRelease = dateReqRelease;
    }
    public String getDateMfgRelease() {
        return this.dateMfgRelease;
    }

    public void setDateMfgRelease(String dateMfgRelease) {
        this.dateMfgRelease = dateMfgRelease;
    }
    public String getStartEffectivity() {
        return this.startEffectivity;
    }

    public void setStartEffectivity(String startEffectivity) {
        this.startEffectivity = startEffectivity;
    }
    public String getDateEngApproval() {
        return this.dateEngApproval;
    }

    public void setDateEngApproval(String dateEngApproval) {
        this.dateEngApproval = dateEngApproval;
    }
    public String getDateCustSubmit() {
        return this.dateCustSubmit;
    }

    public void setDateCustSubmit(String dateCustSubmit) {
        this.dateCustSubmit = dateCustSubmit;
    }
    public String getDateCustDisp() {
        return this.dateCustDisp;
    }

    public void setDateCustDisp(String dateCustDisp) {
        this.dateCustDisp = dateCustDisp;
    }
    public String getDateDraftSubmit() {
        return this.dateDraftSubmit;
    }

    public void setDateDraftSubmit(String dateDraftSubmit) {
        this.dateDraftSubmit = dateDraftSubmit;
    }
    public String getDateAdvRelease() {
        return this.dateAdvRelease;
    }

    public void setDateAdvRelease(String dateAdvRelease) {
        this.dateAdvRelease = dateAdvRelease;
    }
    public String getDateAttachment() {
        return this.dateAttachment;
    }

    public void setDateAttachment(String dateAttachment) {
        this.dateAttachment = dateAttachment;
    }
    public String getRefDoc1() {
        return this.refDoc1;
    }

    public void setRefDoc1(String refDoc1) {
        this.refDoc1 = refDoc1;
    }
    public String getChngDocStatus() {
        return this.chngDocStatus;
    }

    public void setChngDocStatus(String chngDocStatus) {
        this.chngDocStatus = chngDocStatus;
    }
    public String getNewRevision() {
        return this.newRevision;
    }

    public void setNewRevision(String newRevision) {
        this.newRevision = newRevision;
    }
    public String getAffectsIls() {
        return this.affectsIls;
    }

    public void setAffectsIls(String affectsIls) {
        this.affectsIls = affectsIls;
    }
    public String getDateChngDocCmplt() {
        return this.dateChngDocCmplt;
    }

    public void setDateChngDocCmplt(String dateChngDocCmplt) {
        this.dateChngDocCmplt = dateChngDocCmplt;
    }
    public String getRefDoc2() {
        return this.refDoc2;
    }

    public void setRefDoc2(String refDoc2) {
        this.refDoc2 = refDoc2;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getChangeDocStartDate() {
        return this.changeDocStartDate;
    }

    public void setChangeDocStartDate(String changeDocStartDate) {
        this.changeDocStartDate = changeDocStartDate;
    }
    public String getPlannedDateEngApproval() {
        return this.plannedDateEngApproval;
    }

    public void setPlannedDateEngApproval(String plannedDateEngApproval) {
        this.plannedDateEngApproval = plannedDateEngApproval;
    }
    public Long getCaLetterOrd() {
        return this.caLetterOrd;
    }

    public void setCaLetterOrd(Long caLetterOrd) {
        this.caLetterOrd = caLetterOrd;
    }
}
