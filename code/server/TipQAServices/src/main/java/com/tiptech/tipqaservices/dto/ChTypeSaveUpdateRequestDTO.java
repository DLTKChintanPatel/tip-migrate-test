// LINT_TAG FDD6B04C24F5DAD7B2ADE53AE2E712D6AB2C3061DFC978B0278624381DD80C8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeSaveUpdateRequestDTO extends BaseRequestDTO{
    private ChType chType;
    private String memoText;
    private boolean memoTextEdited;

    public ChType getChType() {
        return chType;
    }

    public void setChType(ChType chType) {
        this.chType = chType;
    }

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }

    public Boolean isMemoTextEdited() {
        return memoTextEdited;
    }

    public void setMemoTextEdited(Boolean memoTextEdited) {
        this.memoTextEdited = memoTextEdited;
    }
}
