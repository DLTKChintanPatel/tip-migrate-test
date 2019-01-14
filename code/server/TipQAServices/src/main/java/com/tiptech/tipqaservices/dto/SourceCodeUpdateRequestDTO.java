// LINT_TAG E14A3207B59BA43FD772851DD9736381182EE0F64FE21A4EB8828FF257020487
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SourceCodeUpdateRequestDTO extends BaseRequestDTO{
    private ChSource source;
    private boolean isNew;

    public void setSource(ChSource source) {
        this.source = source;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public ChSource getSource() {
        return source;
    }

    public boolean isIsNew() {
        return isNew;
    }
}
