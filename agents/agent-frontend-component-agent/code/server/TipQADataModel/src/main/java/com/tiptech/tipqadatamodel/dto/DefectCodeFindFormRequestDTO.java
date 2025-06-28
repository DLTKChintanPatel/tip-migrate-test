// LINT_TAG 5582F37F0B83F08AADD0D62AE8F73DEEC5D97CAFFA10FA0A80C238BC6B29A7F9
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
public class DefectCodeFindFormRequestDTO extends BaseRequestDTO{
    private String defectCode;
    private String defLongDesc;
    private String businessUnit;
    private String appliesToFracas;
    private String excludeFromDpm;
    private String forceFailChain;
    private String forceNcCreation;
    private String useForExcessiveDelidding;
    private String useForExcessiveRework;
    private String forceCompDetails;
    private String assembly;
    private String componentDefect;
    private String operErrorDefect;
    private String appliesToCh;
    private String appliesToSn;
    private String appliesToIp;
    private String appliesToSpr;
    private String appliesToNc;
    private String appliesToMtbfReporting;
    private boolean fromMDDefectCodeScreen;

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getDefLongDesc() {
        return defLongDesc;
    }

    public void setDefLongDesc(String defLongDesc) {
        this.defLongDesc = defLongDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToFracas() {
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }

    public String getExcludeFromDpm() {
        return excludeFromDpm;
    }

    public void setExcludeFromDpm(String excludeFromDpm) {
        this.excludeFromDpm = excludeFromDpm;
    }

    public String getForceFailChain() {
        return forceFailChain;
    }

    public void setForceFailChain(String forceFailChain) {
        this.forceFailChain = forceFailChain;
    }

    public String getForceNcCreation() {
        return forceNcCreation;
    }

    public void setForceNcCreation(String forceNcCreation) {
        this.forceNcCreation = forceNcCreation;
    }

    public String getUseForExcessiveDelidding() {
        return useForExcessiveDelidding;
    }

    public void setUseForExcessiveDelidding(String useForExcessiveDelidding) {
        this.useForExcessiveDelidding = useForExcessiveDelidding;
    }

    public String getUseForExcessiveRework() {
        return useForExcessiveRework;
    }

    public void setUseForExcessiveRework(String useForExcessiveRework) {
        this.useForExcessiveRework = useForExcessiveRework;
    }

    public String getForceCompDetails() {
        return forceCompDetails;
    }

    public void setForceCompDetails(String forceCompDetails) {
        this.forceCompDetails = forceCompDetails;
    }

    public String getAssembly() {
        return assembly;
    }

    public void setAssembly(String assembly) {
        this.assembly = assembly;
    }

    public String getComponentDefect() {
        return componentDefect;
    }

    public void setComponentDefect(String componentDefect) {
        this.componentDefect = componentDefect;
    }

    public String getOperErrorDefect() {
        return operErrorDefect;
    }

    public void setOperErrorDefect(String operErrorDefect) {
        this.operErrorDefect = operErrorDefect;
    }

    public String getAppliesToCh() {
        return appliesToCh;
    }

    public void setAppliesToCh(String appliesToCh) {
        this.appliesToCh = appliesToCh;
    }

    public String getAppliesToSn() {
        return appliesToSn;
    }

    public void setAppliesToSn(String appliesToSn) {
        this.appliesToSn = appliesToSn;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToSpr() {
        return appliesToSpr;
    }

    public void setAppliesToSpr(String appliesToSpr) {
        this.appliesToSpr = appliesToSpr;
    }

    public String getAppliesToNc() {
        return appliesToNc;
    }

    public void setAppliesToNc(String appliesToNc) {
        this.appliesToNc = appliesToNc;
    }

    public String getAppliesToMtbfReporting() {
        return appliesToMtbfReporting;
    }

    public void setAppliesToMtbfReporting(String appliesToMtbfReporting) {
        this.appliesToMtbfReporting = appliesToMtbfReporting;
    }

    public boolean isFromMDDefectCodeScreen() {
        return fromMDDefectCodeScreen;
    }

    public void setFromMDDefectCodeScreen(boolean fromMDDefectCodeScreen) {
        this.fromMDDefectCodeScreen = fromMDDefectCodeScreen;
    }
}
