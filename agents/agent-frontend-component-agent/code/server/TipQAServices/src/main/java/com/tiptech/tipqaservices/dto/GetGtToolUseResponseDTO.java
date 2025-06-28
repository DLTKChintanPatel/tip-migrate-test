// LINT_TAG 8721C82C16AF12FAAEE06A0EEE92BB9D979B95C85FAD106ED362A2F01023EA32

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtToolUse;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class GetGtToolUseResponseDTO extends BaseDTO{
    private GtToolUse gtToolUse;
    private GtMaster gtMaster;

    public GetGtToolUseResponseDTO() {
    }

    public GtToolUse getGtToolUse() {
        return gtToolUse;
    }

    public void setGtToolUse(GtToolUse gtToolUse) {
        this.gtToolUse = gtToolUse;
    }

    public GtMaster getGtMaster() {
        return gtMaster;
    }

    public void setGtMaster(GtMaster gtMaster) {
        this.gtMaster = gtMaster;
    }
    
}
