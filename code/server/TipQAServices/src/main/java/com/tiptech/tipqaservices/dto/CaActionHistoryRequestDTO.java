// LINT_TAG E5E196145A9F5373830150348B19E3B3100CFF4F4460B022FBEBD9BACE2D41D1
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
