// LINT_TAG 4CCDAC553750E8E172791D81289245D2D9C3C7F2495DE2A582E08D4E4F9DAB27
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeSaveUpdateRequestDTO extends BaseRequestDTO{
    private ChType chType;
    private boolean histReactivate;
    private boolean useDefaultForReactivate;
    private String memoText;
    private boolean memoTextEdited;

    public void setChType(ChType chType) {
        this.chType = chType;
    }

    public void setHistReactivate(boolean histReactivate) {
        this.histReactivate = histReactivate;
    }

    public void setUseDefaultForReactivate(boolean useDefaultForReactivate) {
        this.useDefaultForReactivate = useDefaultForReactivate;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }

    public void setMemoTextEdited(boolean memoTextEdited) {
        this.memoTextEdited = memoTextEdited;
    }

    public ChType getChType() {
        return chType;
    }

    public boolean isHistReactivate() {
        return histReactivate;
    }

    public boolean isUseDefaultForReactivate() {
        return useDefaultForReactivate;
    }

    public String getMemoText() {
        return memoText;
    }

    public boolean isMemoTextEdited() {
        return memoTextEdited;
    }
}
