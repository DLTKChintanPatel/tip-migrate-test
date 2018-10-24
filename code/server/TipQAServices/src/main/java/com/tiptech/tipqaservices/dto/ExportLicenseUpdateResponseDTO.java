// LINT_TAG 2F9A64EABA0412897C6BEDA04D553EE505914F2EC1F496686CF732C5DC0C8A81
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcExportLicense;
import com.tiptech.tipqadatamodel.domain.AcExportLicenseDetail;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ExportLicenseUpdateResponseDTO extends BaseDTO{

    private AcExportLicense exportLicenseRecord;
    private List<AcExportLicenseDetail> exportLicenseRelations;
    private boolean success;
    private String invalidData;

    public AcExportLicense getExportLicenseRecord() {
        return exportLicenseRecord;
    }

    public void setExportLicenseRecord(AcExportLicense exportLicenseRecord) {
        this.exportLicenseRecord = exportLicenseRecord;
    }

    public List<AcExportLicenseDetail> getExportLicenseRelations() {
        return exportLicenseRelations;
    }

    public void setExportLicenseRelations(List<AcExportLicenseDetail> exportLicenseRelations) {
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
