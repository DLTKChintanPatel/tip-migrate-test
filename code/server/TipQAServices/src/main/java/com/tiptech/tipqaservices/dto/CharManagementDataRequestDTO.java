// LINT_TAG BF3161268C7860494F280A9C5BC64183BCC0BB26EDCDDE17DF9B893FBE9A312B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CharManagementDataRequestDTO extends BaseRequestDTO {
    long charManagementPk;

    public long getCharManagementPk() {
        return charManagementPk;
    }

    public void setCharManagementPk(long charManagementPk) {
        this.charManagementPk = charManagementPk;
    }
}
