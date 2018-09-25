// LINT_TAG 1D7EC44D4F55D345BB141633EF55E27F0B872C98E0EEA52A6DD8D108172F2DA4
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
