// LINT_TAG D1AE5F62F11F40AB799B53F53FB812DDCD0CED160A7A46925F845ECD7D68758B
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
