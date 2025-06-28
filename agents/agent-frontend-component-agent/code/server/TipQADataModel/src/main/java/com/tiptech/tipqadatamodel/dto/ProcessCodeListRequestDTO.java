// LINT_TAG CA515613EDABB354C25967FCD82C6783FC17A0318FE7BBAB6A9D180F1D205041
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class ProcessCodeListRequestDTO extends BaseRequestDTO {

    private String processCode;
    private String processDesc;
    private String appliesToAm;
    private String appliesToCa;
    private String appliesToIp;
    private String appliesToNcCreate;
    private String appliesToNcIdent;
    private String appliesToSr;
    private String customerApproval;
    private String processCategory;
    private String processIntS;
    private String processIntSRev;
    private String processSRev;
    private String processSpec;
    private String specialProcess;

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getProcessDesc() {
        return processDesc;
    }

    public void setProcessDesc(String processDesc) {
        this.processDesc = processDesc;
    }

    public String getAppliesToAm() {
        return appliesToAm;
    }

    public void setAppliesToAm(String appliesToAm) {
        this.appliesToAm = appliesToAm;
    }

    public String getAppliesToCa() {
        return appliesToCa;
    }

    public void setAppliesToCa(String appliesToCa) {
        this.appliesToCa = appliesToCa;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToNcCreate() {
        return appliesToNcCreate;
    }

    public void setAppliesToNcCreate(String appliesToNcCreate) {
        this.appliesToNcCreate = appliesToNcCreate;
    }

    public String getAppliesToNcIdent() {
        return appliesToNcIdent;
    }

    public void setAppliesToNcIdent(String appliesToNcIdent) {
        this.appliesToNcIdent = appliesToNcIdent;
    }

    public String getAppliesToSr() {
        return appliesToSr;
    }

    public void setAppliesToSr(String appliesToSr) {
        this.appliesToSr = appliesToSr;
    }

    public String getCustomerApproval() {
        return customerApproval;
    }

    public void setCustomerApproval(String customerApproval) {
        this.customerApproval = customerApproval;
    }

    public String getProcessCategory() {
        return processCategory;
    }

    public void setProcessCategory(String processCategory) {
        this.processCategory = processCategory;
    }

    public String getProcessIntS() {
        return processIntS;
    }

    public void setProcessIntS(String processIntS) {
        this.processIntS = processIntS;
    }

    public String getProcessIntSRev() {
        return processIntSRev;
    }

    public void setProcessIntSRev(String processIntSRev) {
        this.processIntSRev = processIntSRev;
    }

    public String getProcessSRev() {
        return processSRev;
    }

    public void setProcessSRev(String processSRev) {
        this.processSRev = processSRev;
    }

    public String getProcessSpec() {
        return processSpec;
    }

    public void setProcessSpec(String processSpec) {
        this.processSpec = processSpec;
    }

    public String getSpecialProcess() {
        return specialProcess;
    }

    public void setSpecialProcess(String specialProcess) {
        this.specialProcess = specialProcess;
    }

}
