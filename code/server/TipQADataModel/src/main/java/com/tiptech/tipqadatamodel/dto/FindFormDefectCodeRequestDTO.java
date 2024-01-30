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
public class FindFormDefectCodeRequestDTO extends BaseRequestDTO{
     
private String moduleType;
private String defectCode;
private String defLongDesc;
private String appliesToFracas;
private String excludeFromDpm;
private String forceFailChain;
private String forceNcCreation;
private String useForExcessiveRework;
private String useForExcessiveDelidding;
private String forceCompDetails;
private String componentDefect;
private String assembly;
private String operErrorDefect;

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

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

    public String getUseForExcessiveRework() {
        return useForExcessiveRework;
    }

    public void setUseForExcessiveRework(String useForExcessiveRework) {
        this.useForExcessiveRework = useForExcessiveRework;
    }

    public String getUseForExcessiveDelidding() {
        return useForExcessiveDelidding;
    }

    public void setUseForExcessiveDelidding(String useForExcessiveDelidding) {
        this.useForExcessiveDelidding = useForExcessiveDelidding;
    }

    public String getForceCompDetails() {
        return forceCompDetails;
    }

    public void setForceCompDetails(String forceCompDetails) {
        this.forceCompDetails = forceCompDetails;
    }

    public String getComponentDefect() {
        return componentDefect;
    }

    public void setComponentDefect(String componentDefect) {
        this.componentDefect = componentDefect;
    }

    public String getAssembly() {
        return assembly;
    }

    public void setAssembly(String assembly) {
        this.assembly = assembly;
    }

    public String getOperErrorDefect() {
        return operErrorDefect;
    }

    public void setOperErrorDefect(String operErrorDefect) {
        this.operErrorDefect = operErrorDefect;
    }

        
    
}
