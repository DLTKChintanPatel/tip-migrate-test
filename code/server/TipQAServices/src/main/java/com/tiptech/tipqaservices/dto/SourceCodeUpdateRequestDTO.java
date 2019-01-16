// LINT_TAG 5EE346465CDE2446B6290FDFA23B488DB403E706BCDE05B912AF0A85D2244CFE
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
