// LINT_TAG 2CE83161DA810A4301BC127625A2B790E97131DDB8046D17885CB008831AE818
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
