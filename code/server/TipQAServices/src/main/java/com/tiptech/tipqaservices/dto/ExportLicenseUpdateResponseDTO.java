// LINT_TAG 2EB05255BA98D90A3AB3B66F9A8357BB6A067813544C35ABF62A500715C51A60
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
    
}
