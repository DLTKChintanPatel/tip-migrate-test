// LINT_TAG 3E90B54BFE6B804CAF2B7BF51167CEE5071C1F1172EEAD61C2FC274D6C8114A5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcAging;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class NcActionHistoryRequestDTO extends BaseRequestDTO {
    private NcAging ncAging;
    private String actionHistoryComments;

    public NcAging getNcAging() {
        return ncAging;
    }

    public void setNcAging(NcAging ncAging) {
        this.ncAging = ncAging;
    }

    public String getActionHistoryComments() {
        return actionHistoryComments;
    }

    public void setActionHistoryComments(String actionHistoryComments) {
        this.actionHistoryComments = actionHistoryComments;
    }
}
