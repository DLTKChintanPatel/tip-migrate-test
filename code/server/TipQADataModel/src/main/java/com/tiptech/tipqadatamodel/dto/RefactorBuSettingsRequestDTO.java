// LINT_TAG 323E8DB05BD2E70B5B1F4A0D26791CD80CFFF8E480B78C860FF95ACDF9812BA1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Enosis
 */
public class RefactorBuSettingsRequestDTO extends BaseRequestDTO {

    private ExportBuSettingsRequestDTO exportReqDTO;
    private String module;
    private String type;
    private String selectedExportOption;

    public ExportBuSettingsRequestDTO getExportReqDTO() {
        return exportReqDTO;
    }

    public void setExportReqDTO(ExportBuSettingsRequestDTO exportReqDTO) {
        this.exportReqDTO = exportReqDTO;
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getSelectedExportOption() {
        return selectedExportOption;
    }

    public void setSelectedExportOption(String selectedExportOption) {
        this.selectedExportOption = selectedExportOption;
    }
}
