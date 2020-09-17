// LINT_TAG C3FD265C73FFE87E5E43B7A8A153468906153D4A24A1F5A51E5611A089E28882
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqTypeRequestDTO extends BaseRequestDTO {
    private String type;

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }
}
