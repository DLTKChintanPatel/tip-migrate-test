// LINT_TAG 33013F3AE6551D988F1A9FBD5C4873B7EF9144A702E808FAE5D8999E34854D51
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
