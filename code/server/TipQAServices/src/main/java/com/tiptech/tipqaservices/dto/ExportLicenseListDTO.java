// LINT_TAG EE6370C188BF7BDD854D8C8580FBA255CC231A0CD98A74A758434050F807AFDB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcExportLicense;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ExportLicenseListDTO extends BaseDTO {
    
    private List<AcExportLicense> exportLicenseList;

    public List<AcExportLicense> getExportLicenseList() {
        return exportLicenseList;
    }

    public void setExportLicenseList(List<AcExportLicense> exportLicenseList) {
        this.exportLicenseList = exportLicenseList;
    }
    
}
