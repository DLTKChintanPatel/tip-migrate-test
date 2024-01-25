// LINT_TAG 1D94B5C1566BD7033FDA13C2795CD17A1D704646D1192A86183DF07F7BFAD7F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChSource;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SourceCodeUpdateRequestDTO extends BaseRequestDTO{
    private ChSource source;
    private boolean isNew;
    private boolean isReactivating;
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

    public boolean isIsReactivating() { return isReactivating;}

    public void setIsReactivating(boolean reactivating) { isReactivating = reactivating;}
}
