// LINT_TAG DA4EF86B860468037F2E4017A4799F9B7DE558B5264AFBE3968E7EBA273F3042
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Enosis
 */
public class ExportBuSettingsRequestDTO extends BaseRequestDTO {

    private String acParameters;
    private String ipParameters;
    private String riParameters;
    private String snParameters;
    private String spcParameters;
    private String tmParameters;
    private String tcmParameters;
    private String includeUiConfig;
    private String exportDataSegments;
    private String shouldExportDmType;
    private List<String> dmTypeList;

    public String getAcParameters() {
        return acParameters;
    }

    public void setAcParameters(String acParameters) {
        this.acParameters = acParameters;
    }

    public String getIpParameters() {
        return ipParameters;
    }

    public void setIpParameters(String ipParameters) {
        this.ipParameters = ipParameters;
    }

    public String getRiParameters() {
        return riParameters;
    }

    public void setRiParameters(String riParameters) {
        this.riParameters = riParameters;
    }

    public String getSnParameters() {
        return snParameters;
    }

    public void setSnParameters(String snParameters) {
        this.snParameters = snParameters;
    }

    public String getSpcParameters() {
        return spcParameters;
    }

    public void setSpcParameters(String spcParameters) {
        this.spcParameters = spcParameters;
    }

    public String getTmParameters() {
        return tmParameters;
    }

    public void setTmParameters(String tmParameters) {
        this.tmParameters = tmParameters;
    }

    public String getTcmParameters() {
        return tcmParameters;
    }

    public void setTcmParameters(String tcmParameters) {
        this.tcmParameters = tcmParameters;
    }

    public String getIncludeUiConfig() {
        return includeUiConfig;
    }

    public void setIncludeUiConfig(String includeUiConfig) {
        this.includeUiConfig = includeUiConfig;
    }

    public String getExportDataSegments() {
        return exportDataSegments;
    }

    public void setExportDataSegments(String exportDataSegments) {
        this.exportDataSegments = exportDataSegments;
    }

    public String getShouldExportDmType() {
        return shouldExportDmType;
    }

    public void setShouldExportDmType(String shouldExportDmType) {
        this.shouldExportDmType = shouldExportDmType;
    }

    public List<String> getDmTypeList() {
        return dmTypeList;
    }

    public void setDmTypeList(List<String> dmTypeList) {
        this.dmTypeList = dmTypeList;
    }
}
