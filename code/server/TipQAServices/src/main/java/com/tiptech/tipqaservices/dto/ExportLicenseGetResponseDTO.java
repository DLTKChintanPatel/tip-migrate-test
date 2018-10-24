// LINT_TAG 4A68E366BB494A18920D79E577F2C53DC6D03820432DA316127AC03757EDBB3F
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


public class ExportLicenseGetResponseDTO extends BaseDTO{
    
    private AcExportLicense exportLicenseRecord;
    private List<AcExportLicenseDetail> exportLicenseRelations;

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

}
