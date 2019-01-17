// LINT_TAG 97DA289C472F2022647BC0B4079A156629FE5C54CF3594E906AE548536F2358A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChStandardLetter;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SaveOrUpdateChLetterTypeResponseDTO extends BaseDTO{
    private ChStandardLetter chLetterType;

    public ChStandardLetter getChLetterType() {
        return chLetterType;
    }

    public void setChLetterType(ChStandardLetter chLetterType) {
        this.chLetterType = chLetterType;
    }
}
