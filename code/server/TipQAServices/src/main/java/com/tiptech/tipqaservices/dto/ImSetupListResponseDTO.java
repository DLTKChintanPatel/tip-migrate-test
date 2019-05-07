// LINT_TAG 2F5CC69AC6642BD21343C86430033D4F46F0E3A87E3B6F4FA8936D15AF4C87AA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ImSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class ImSetupListResponseDTO extends BaseDTO{
    private List<ImSetup> imSetupList;

    public ImSetupListResponseDTO() {
    }

    public List<ImSetup> getImSetupList() {
        return imSetupList;
    }

    public void setImSetupList(List<ImSetup> imSetupList) {
        this.imSetupList = imSetupList;
    }
    
}
