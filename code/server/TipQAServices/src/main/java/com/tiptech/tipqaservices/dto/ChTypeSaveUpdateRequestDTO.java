// LINT_TAG 5925E598B6DB3BD6B3651437281C1E674133EF70732C4E0E8CDD19317FD9D2F1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChType;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeSaveUpdateRequestDTO extends BaseRequestDTO{
    private ChType chType;
    private boolean histReactivate;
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

    public boolean getHistReactivate() {
        return histReactivate;
    }

    public void setHistReactivate(boolean histReactivate) {
        this.histReactivate = histReactivate;
    }
}
