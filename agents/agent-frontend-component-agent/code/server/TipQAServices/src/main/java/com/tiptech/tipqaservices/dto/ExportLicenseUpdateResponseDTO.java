// LINT_TAG 4EB72D97B18F8D25CE4E8CCE42FB8394F43C5102D7B48660C33297788A7A92F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcExportLicense;
import com.tiptech.tipqadatamodel.dto.AcExportLicenseDetailDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ExportLicenseUpdateResponseDTO extends BaseDTO{

    private AcExportLicense exportLicenseRecord;
    private List<AcExportLicenseDetailDTO> exportLicenseRelations;
    private boolean success;
    private String invalidData;

    public AcExportLicense getExportLicenseRecord() {
        return exportLicenseRecord;
    }

    public void setExportLicenseRecord(AcExportLicense exportLicenseRecord) {
        this.exportLicenseRecord = exportLicenseRecord;
    }

    public List<AcExportLicenseDetailDTO> getExportLicenseRelations() {
        return exportLicenseRelations;
    }

    public void setExportLicenseRelations(List<AcExportLicenseDetailDTO> exportLicenseRelations) {
        this.exportLicenseRelations = exportLicenseRelations;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getInvalidData() {
        return invalidData;
    }

    public void setInvalidData(String invalidData) {
        this.invalidData = invalidData;
    }
    
}
