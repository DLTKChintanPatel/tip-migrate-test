// LINT_TAG A3CB008F2F0B87BD67A87283F2A671EC67B674A2A64D8A32C12CE49678B97FD2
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
