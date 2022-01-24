// LINT_TAG 4882D98A1F586F09A1A7753A45BF418CD179E937F7602C853BAA7339D5C778F9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaAging;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CaActionHistoryRequestDTO extends BaseRequestDTO {
    private CaAging caAging;
    private String actionHistoryComments;

    public CaAging getCaAging() {
        return caAging;
    }

    public void setCaAging(CaAging caAging) {
        this.caAging = caAging;
    }

    public String getActionHistoryComments() {
        return actionHistoryComments;
    }

    public void setActionHistoryComments(String actionHistoryComments) {
        this.actionHistoryComments = actionHistoryComments;
    }
}
