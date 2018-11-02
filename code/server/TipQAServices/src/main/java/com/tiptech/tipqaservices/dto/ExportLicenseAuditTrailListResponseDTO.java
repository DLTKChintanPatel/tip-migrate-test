// LINT_TAG 347B47F0CAEBE16745AEB88E106ED5B1574C547359766C89A3555265DA77E0CE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcExportLicenseAudit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ExportLicenseAuditTrailListResponseDTO extends BaseDTO {
    
    private List<AcExportLicenseAudit> exportLicenseHistoryList;

    public List<AcExportLicenseAudit> getExportLicenseHistoryList() {
        return exportLicenseHistoryList;
    }

    public void setExportLicenseHistoryList(List<AcExportLicenseAudit> exportLicenseHistoryList) {
        this.exportLicenseHistoryList = exportLicenseHistoryList;
    }

}
