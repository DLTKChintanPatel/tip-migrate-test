// LINT_TAG B7A103AF52399A9B80638EE32E5E581C905F95504F223C8D77D535A0AA868A08
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class SourceCodeUpdateResponseDTO extends BaseDTO{
    private ChSource source;

    public void setSource(ChSource source) {
        this.source = source;
    }

    public ChSource getSource() {
        return source;
    }
}
