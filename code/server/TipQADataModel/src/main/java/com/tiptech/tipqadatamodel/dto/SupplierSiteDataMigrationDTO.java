// LINT_TAG E0FA627D09B75A90EC738CC7FCF56763863401FD9341407B191F251CB8204E34
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaSuprecPopDetail;
import com.tiptech.tipqadatamodel.domain.GDmVendorRel;
import com.tiptech.tipqadatamodel.domain.GVendorReportSetup;
import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.domain.SrCommodityStatus;
import com.tiptech.tipqadatamodel.domain.SrPCodes;
import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.SrPnCert;
import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import com.tiptech.tipqadatamodel.domain.SrStatChange;
import java.util.Date;
import java.util.List;

/**
 *
 * @author mob
 */
public class SupplierSiteDataMigrationDTO {
    
    private List<SrPnCert> pnCerts;
    private List<String> pnListForCerts;
    private List<SrPCodes> processCapabilityCodes;
    private List<String> processCodeList;
    private List<SrStatChange> statsChange;
    private List<Date> cDateList;
    private GVendorSurvey survey;
    private GVendorSurvey surveyWithSite;
    private GVendorReportSetup reportSetup;
    private GVendorReportSetup reportSetupWithSite;
    private List<SrCommodityStatus> commodityStatuses;
    private List<String> commRefList;
    private List<SrPartNumberStatus> pnStatuses;
    private List<String> pnListForStatuses;
    private List<SrQicRanks> qicRanks;
    private List<String> qicList;
    private List<GDmVendorRel> dmVendorRels;
    private List<Long> dmsnList;
    private List<CaSuprecPopDetail> caSuprecPopDetails;
    private List<Long> popupIdList;
    

    public List<SrPnCert> getPnCerts() {
        return pnCerts;
    }

    public void setPnCerts(List<SrPnCert> pnCerts) {
        this.pnCerts = pnCerts;
    }

    public List<String> getPnListForCerts() {
        return pnListForCerts;
    }

    public void setPnListForCerts(List<String> pnListForCerts) {
        this.pnListForCerts = pnListForCerts;
    }

    public List<SrPCodes> getProcessCapabilityCodes() {
        return processCapabilityCodes;
    }

    public void setProcessCapabilityCodes(List<SrPCodes> processCapabilityCodes) {
        this.processCapabilityCodes = processCapabilityCodes;
    }

    public List<String> getProcessCodeList() {
        return processCodeList;
    }

    public void setProcessCodeList(List<String> processCodeList) {
        this.processCodeList = processCodeList;
    }

    public List<SrStatChange> getStatsChange() {
        return statsChange;
    }

    public void setStatsChange(List<SrStatChange> statsChange) {
        this.statsChange = statsChange;
    }

    public List<Date> getcDateList() {
        return cDateList;
    }

    public void setcDateList(List<Date> cDateList) {
        this.cDateList = cDateList;
    }

    public GVendorSurvey getSurvey() {
        return survey;
    }

    public void setSurvey(GVendorSurvey survey) {
        this.survey = survey;
    }

    public GVendorSurvey getSurveyWithSite() {
        return surveyWithSite;
    }

    public void setSurveyWithSite(GVendorSurvey surveyWithSite) {
        this.surveyWithSite = surveyWithSite;
    }

    public GVendorReportSetup getReportSetup() {
        return reportSetup;
    }

    public void setReportSetup(GVendorReportSetup reportSetup) {
        this.reportSetup = reportSetup;
    }

    public GVendorReportSetup getReportSetupWithSite() {
        return reportSetupWithSite;
    }

    public void setReportSetupWithSite(GVendorReportSetup reportSetupWithSite) {
        this.reportSetupWithSite = reportSetupWithSite;
    }

    public List<SrCommodityStatus> getCommodityStatuses() {
        return commodityStatuses;
    }

    public void setCommodityStatuses(List<SrCommodityStatus> commodityStatuses) {
        this.commodityStatuses = commodityStatuses;
    }

    public List<String> getCommRefList() {
        return commRefList;
    }

    public void setCommRefList(List<String> commRefList) {
        this.commRefList = commRefList;
    }

    public List<SrPartNumberStatus> getPnStatuses() {
        return pnStatuses;
    }

    public void setPnStatuses(List<SrPartNumberStatus> pnStatuses) {
        this.pnStatuses = pnStatuses;
    }

    public List<String> getPnListForStatuses() {
        return pnListForStatuses;
    }

    public void setPnListForStatuses(List<String> pnListForStatuses) {
        this.pnListForStatuses = pnListForStatuses;
    }

    public List<SrQicRanks> getQicRanks() {
        return qicRanks;
    }

    public void setQicRanks(List<SrQicRanks> qicRanks) {
        this.qicRanks = qicRanks;
    }

    public List<String> getQicList() {
        return qicList;
    }

    public void setQicList(List<String> qicList) {
        this.qicList = qicList;
    }

    public List<GDmVendorRel> getDmVendorRels() {
        return dmVendorRels;
    }

    public void setDmVendorRels(List<GDmVendorRel> dmVendorRels) {
        this.dmVendorRels = dmVendorRels;
    }

    public List<Long> getDmsnList() {
        return dmsnList;
    }

    public void setDmsnList(List<Long> dmsnList) {
        this.dmsnList = dmsnList;
    }

    public List<CaSuprecPopDetail> getCaSuprecPopDetails() {
        return caSuprecPopDetails;
    }

    public void setCaSuprecPopDetails(List<CaSuprecPopDetail> caSuprecPopDetails) {
        this.caSuprecPopDetails = caSuprecPopDetails;
    }

    public List<Long> getPopupIdList() {
        return popupIdList;
    }

    public void setPopupIdList(List<Long> popupIdList) {
        this.popupIdList = popupIdList;
    }
    
}
