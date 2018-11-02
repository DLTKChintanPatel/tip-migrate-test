// LINT_TAG 1B50AD639C74AEA50FBEE25E064B839BE7F5F1E36F05543A92CAF819885F6734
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


public class ExportLicenseGetResponseDTO extends BaseDTO{
    
    private AcExportLicense exportLicenseRecord;
    private List<AcExportLicenseDetailDTO> exportLicenseRelations;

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

}
