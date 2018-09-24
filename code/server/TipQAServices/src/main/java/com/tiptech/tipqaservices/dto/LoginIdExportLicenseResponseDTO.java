// LINT_TAG C3A1192FA210D59205C9AAEFCFC379D4261307F170CD9FBD02247162D7147FE1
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
