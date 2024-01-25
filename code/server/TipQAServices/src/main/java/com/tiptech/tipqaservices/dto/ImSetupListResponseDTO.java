// LINT_TAG A76780D9FA8F394469E0BBB8F222B2B0E7246FF9F8FB7B7F187149E80A56A3D5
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
