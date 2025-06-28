package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaGenericPop2;
import com.tiptech.tipqadatamodel.interfaces.PopupReportData;

import java.text.SimpleDateFormat;

import static java.util.Objects.isNull;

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
        this.caGenericPop2Pk = !isNull(caGenericPop2.getCaGenericPop2Pk()) ? caGenericPop2.getCaGenericPop2Pk() : 0L;
        this.casn = !isNull(caGenericPop2.getCasn()) ? caGenericPop2.getCasn() : 0L;
        this.caLetter = !isNull(caGenericPop2.getCaLetter()) ? caGenericPop2.getCaLetter() : "";
        this.refDocNbr = !isNull(caGenericPop2.getRefDocNbr()) ? caGenericPop2.getRefDocNbr() : "";
        this.dateFound = !isNull(caGenericPop2.getDateFound()) ? new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateFound()) : "";
        this.dateRespCmplt = !isNull(caGenericPop2.getDateRespCmplt()) ? new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateRespCmplt()) : "";
        this.dateFlwupCmplt = !isNull(caGenericPop2.getDateFlwupCmplt()) ? new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateFlwupCmplt()) : "";
        this.pointOfContact = !isNull(caGenericPop2.getPointOfContact()) ? caGenericPop2.getPointOfContact() : "";
        this.flwupAuditor = !isNull(caGenericPop2.getFlwupAuditor()) ? caGenericPop2.getFlwupAuditor() : "";
        this.custContact = !isNull(caGenericPop2.getCustContact()) ? caGenericPop2.getCustContact() : "";
        this.chngDocNbr = !isNull(caGenericPop2.getChngDocNbr()) ? caGenericPop2.getChngDocNbr() : "";
        this.chrgNbr = !isNull(caGenericPop2.getChrgNbr()) ? caGenericPop2.getChrgNbr() : "";
        this.dateReqRelease = !isNull(caGenericPop2.getDateReqRelease()) ? new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateReqRelease()) : "";
        this.dateMfgRelease = !isNull(caGenericPop2.getDateMfgRelease()) ? new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateMfgRelease()) : "";
        this.startEffectivity = !isNull(caGenericPop2.getStartEffectivity()) ? caGenericPop2.getStartEffectivity() : "";
        this.dateEngApproval = !isNull(caGenericPop2.getDateEngApproval()) ? new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateEngApproval()) : "";
        this.dateCustSubmit = !isNull(caGenericPop2.getDateCustSubmit()) ? new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateCustSubmit()) : "";
        this.dateCustDisp =!isNull(caGenericPop2.getDateCustDisp()) ?  new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateCustDisp()) : "";
        this.dateDraftSubmit = !isNull(caGenericPop2.getDateDraftSubmit()) ? new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateDraftSubmit()) : "";
        this.dateAdvRelease = !isNull(caGenericPop2.getDateAdvRelease()) ? new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateAdvRelease()) : "";
        this.dateAttachment = !isNull(caGenericPop2.getDateAttachment()) ? new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateAttachment()) : "";
        this.refDoc1 = !isNull(caGenericPop2.getRefDoc1()) ? caGenericPop2.getRefDoc1() : "";
        this.chngDocStatus = !isNull(caGenericPop2.getChngDocStatus()) ? caGenericPop2.getChngDocStatus() : "";
        this.newRevision = !isNull(caGenericPop2.getNewRevision()) ? caGenericPop2.getNewRevision() : "";
        this.affectsIls = !isNull(caGenericPop2.getAffectsIls()) ? caGenericPop2.getAffectsIls() : "";
        this.dateChngDocCmplt = !isNull(caGenericPop2.getDateChngDocCmplt()) ? new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getDateChngDocCmplt()) : "";
        this.refDoc2 = !isNull(caGenericPop2.getRefDoc2()) ? caGenericPop2.getRefDoc2() : "";
        this.businessUnit = !isNull(caGenericPop2.getBusinessUnit()) ? caGenericPop2.getBusinessUnit() : "";
        this.changeDocStartDate = !isNull(caGenericPop2.getChangeDocStartDate()) ? new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getChangeDocStartDate()) : "";
        this.plannedDateEngApproval = !isNull(caGenericPop2.getPlannedDateEngApproval()) ? new SimpleDateFormat("MM/dd/yyyy").format(caGenericPop2.getPlannedDateEngApproval()) : "";
        this.caLetterOrd = !isNull(caGenericPop2.getCaLetterOrd()) ? caGenericPop2.getCaLetterOrd() : 0L;
    }

    public long getCaGenericPop2Pk() {
        return caGenericPop2Pk;
    }

    public void setCaGenericPop2Pk(long caGenericPop2Pk) {
        this.caGenericPop2Pk = caGenericPop2Pk;
    }

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }

    public String getRefDocNbr() {
        return refDocNbr;
    }

    public void setRefDocNbr(String refDocNbr) {
        this.refDocNbr = refDocNbr;
    }

    public String getDateFound() {
        return dateFound;
    }

    public void setDateFound(String dateFound) {
        this.dateFound = dateFound;
    }

    public String getDateRespCmplt() {
        return dateRespCmplt;
    }

    public void setDateRespCmplt(String dateRespCmplt) {
        this.dateRespCmplt = dateRespCmplt;
    }

    public String getDateFlwupCmplt() {
        return dateFlwupCmplt;
    }

    public void setDateFlwupCmplt(String dateFlwupCmplt) {
        this.dateFlwupCmplt = dateFlwupCmplt;
    }

    public String getPointOfContact() {
        return pointOfContact;
    }

    public void setPointOfContact(String pointOfContact) {
        this.pointOfContact = pointOfContact;
    }

    public String getFlwupAuditor() {
        return flwupAuditor;
    }

    public void setFlwupAuditor(String flwupAuditor) {
        this.flwupAuditor = flwupAuditor;
    }

    public String getCustContact() {
        return custContact;
    }

    public void setCustContact(String custContact) {
        this.custContact = custContact;
    }

    public String getChngDocNbr() {
        return chngDocNbr;
    }

    public void setChngDocNbr(String chngDocNbr) {
        this.chngDocNbr = chngDocNbr;
    }

    public String getChrgNbr() {
        return chrgNbr;
    }

    public void setChrgNbr(String chrgNbr) {
        this.chrgNbr = chrgNbr;
    }

    public String getDateReqRelease() {
        return dateReqRelease;
    }

    public void setDateReqRelease(String dateReqRelease) {
        this.dateReqRelease = dateReqRelease;
    }

    public String getDateMfgRelease() {
        return dateMfgRelease;
    }

    public void setDateMfgRelease(String dateMfgRelease) {
        this.dateMfgRelease = dateMfgRelease;
    }

    public String getStartEffectivity() {
        return startEffectivity;
    }

    public void setStartEffectivity(String startEffectivity) {
        this.startEffectivity = startEffectivity;
    }

    public String getDateEngApproval() {
        return dateEngApproval;
    }

    public void setDateEngApproval(String dateEngApproval) {
        this.dateEngApproval = dateEngApproval;
    }

    public String getDateCustSubmit() {
        return dateCustSubmit;
    }

    public void setDateCustSubmit(String dateCustSubmit) {
        this.dateCustSubmit = dateCustSubmit;
    }

    public String getDateCustDisp() {
        return dateCustDisp;
    }

    public void setDateCustDisp(String dateCustDisp) {
        this.dateCustDisp = dateCustDisp;
    }

    public String getDateDraftSubmit() {
        return dateDraftSubmit;
    }

    public void setDateDraftSubmit(String dateDraftSubmit) {
        this.dateDraftSubmit = dateDraftSubmit;
    }

    public String getDateAdvRelease() {
        return dateAdvRelease;
    }

    public void setDateAdvRelease(String dateAdvRelease) {
        this.dateAdvRelease = dateAdvRelease;
    }

    public String getDateAttachment() {
        return dateAttachment;
    }

    public void setDateAttachment(String dateAttachment) {
        this.dateAttachment = dateAttachment;
    }

    public String getRefDoc1() {
        return refDoc1;
    }

    public void setRefDoc1(String refDoc1) {
        this.refDoc1 = refDoc1;
    }

    public String getChngDocStatus() {
        return chngDocStatus;
    }

    public void setChngDocStatus(String chngDocStatus) {
        this.chngDocStatus = chngDocStatus;
    }

    public String getNewRevision() {
        return newRevision;
    }

    public void setNewRevision(String newRevision) {
        this.newRevision = newRevision;
    }

    public String getAffectsIls() {
        return affectsIls;
    }

    public void setAffectsIls(String affectsIls) {
        this.affectsIls = affectsIls;
    }

    public String getDateChngDocCmplt() {
        return dateChngDocCmplt;
    }

    public void setDateChngDocCmplt(String dateChngDocCmplt) {
        this.dateChngDocCmplt = dateChngDocCmplt;
    }

    public String getRefDoc2() {
        return refDoc2;
    }

    public void setRefDoc2(String refDoc2) {
        this.refDoc2 = refDoc2;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getChangeDocStartDate() {
        return changeDocStartDate;
    }

    public void setChangeDocStartDate(String changeDocStartDate) {
        this.changeDocStartDate = changeDocStartDate;
    }

    public String getPlannedDateEngApproval() {
        return plannedDateEngApproval;
    }

    public void setPlannedDateEngApproval(String plannedDateEngApproval) {
        this.plannedDateEngApproval = plannedDateEngApproval;
    }

    public Long getCaLetterOrd() {
        return caLetterOrd;
    }

    public void setCaLetterOrd(Long caLetterOrd) {
        this.caLetterOrd = caLetterOrd;
    }
}
