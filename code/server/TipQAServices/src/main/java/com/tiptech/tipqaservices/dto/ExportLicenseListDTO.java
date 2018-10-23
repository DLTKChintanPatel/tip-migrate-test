// LINT_TAG 977CDF2358657493F24E96CF4E6E85B604962CAB4D46438956DDA20F8AF32D47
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
