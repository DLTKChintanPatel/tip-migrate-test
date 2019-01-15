// LINT_TAG 5A6C7510E7838B10DA93723A85E26051E69FF5EE67CDB92C88EE03F606E9B1B9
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
