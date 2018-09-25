// LINT_TAG F1ADF8174B741A5DEA29642F07746452FB521A0CA5F425530EB8C8E3B4637171
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdExportLicenseDTO;
import java.util.List;

public class LoginIdExportLicenseResponseDTO extends BaseDTO {
    List<LoginIdExportLicenseDTO> exportLicenseList;

    public List<LoginIdExportLicenseDTO> getExportLicenseList() {
        return exportLicenseList;
    }

    public void setExportLicenseList(List<LoginIdExportLicenseDTO> exportLicenseList) {
        this.exportLicenseList = exportLicenseList;
    }
}
