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

    private String exportAcParameters;
    private String exportIpParameters;
    private String exportRiParameters;
    private String exportSnParameters;
    private String exportSpcParameters;
    private String exportTmParameters;
    private String exportTcmParameters;
    private String includeUiConfig;
    private String exportDataSegments;
    private String exportDmType;
    private List<String> dmTypeList;

    public String getExportAcParameters() {
        return exportAcParameters;
    }

    public void setExportAcParameters(String exportAcParameters) {
        this.exportAcParameters = exportAcParameters;
    }

    public String getExportIpParameters() {
        return exportIpParameters;
    }

    public void setExportIpParameters(String exportIpParameters) {
        this.exportIpParameters = exportIpParameters;
    }

    public String getExportRiParameters() {
        return exportRiParameters;
    }

    public void setExportRiParameters(String exportRiParameters) {
        this.exportRiParameters = exportRiParameters;
    }

    public String getExportSnParameters() {
        return exportSnParameters;
    }

    public void setExportSnParameters(String exportSnParameters) {
        this.exportSnParameters = exportSnParameters;
    }

    public String getExportSpcParameters() {
        return exportSpcParameters;
    }

    public void setExportSpcParameters(String exportSpcParameters) {
        this.exportSpcParameters = exportSpcParameters;
    }

    public String getExportTmParameters() {
        return exportTmParameters;
    }

    public void setExportTmParameters(String exportTmParameters) {
        this.exportTmParameters = exportTmParameters;
    }

    public String getExportTcmParameters() {
        return exportTcmParameters;
    }

    public void setExportTcmParameters(String exportTcmParameters) {
        this.exportTcmParameters = exportTcmParameters;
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

    public String getExportDmType() {
        return exportDmType;
    }

    public void setExportDmType(String exportDmType) {
        this.exportDmType = exportDmType;
    }

    public List<String> getDmTypeList() {
        return dmTypeList;
    }

    public void setDmTypeList(List<String> dmTypeList) {
        this.dmTypeList = dmTypeList;
    }
}
