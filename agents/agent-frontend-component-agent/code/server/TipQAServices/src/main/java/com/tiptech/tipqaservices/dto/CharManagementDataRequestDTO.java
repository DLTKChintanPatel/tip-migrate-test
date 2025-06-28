// LINT_TAG 1BA6DB830A47502C205DF3478AFF01A42DFEFE9828515A1B25EB6F0B7A07E55
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CharManagementDataRequestDTO extends BaseRequestDTO {
    private long charManagementPk;
    private String moduleType;

    public long getCharManagementPk() {
        return charManagementPk;
    }

    public void setCharManagementPk(long charManagementPk) {
        this.charManagementPk = charManagementPk;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
}
