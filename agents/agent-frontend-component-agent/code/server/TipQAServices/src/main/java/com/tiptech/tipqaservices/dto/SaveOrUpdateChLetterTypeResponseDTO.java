// LINT_TAG E71BD98DAFEF4D4A8FA2135468DD19D2D7787F02EBB988C590FFC0939C67EB3C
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
