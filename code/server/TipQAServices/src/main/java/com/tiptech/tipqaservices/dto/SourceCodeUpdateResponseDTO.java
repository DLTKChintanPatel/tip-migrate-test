// LINT_TAG 6B6C957975B1307C4746A3206D284EB1E394A886C454222A8D8452F36EE375A5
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
