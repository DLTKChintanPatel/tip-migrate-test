// LINT_TAG BE9895C0E85689C16CC15143B9BCA8401384485C9E26D9BCFEBCDDCD091D1612
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChTypeToSource;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToSourceDeleteRequestDTO extends BaseRequestDTO{
    private ChTypeToSource chTypeToSource;

    public ChTypeToSource getChTypeToSource() {
        return chTypeToSource;
    }

    public void setChTypeToSource(ChTypeToSource chTypeToSource) {
        this.chTypeToSource = chTypeToSource;
    }
}
