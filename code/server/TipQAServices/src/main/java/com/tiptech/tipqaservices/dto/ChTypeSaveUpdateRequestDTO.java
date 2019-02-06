// LINT_TAG E45C485DFB97581D0526DDF93919C7723B6FEE5DCD9D82C8948411734156AF09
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
