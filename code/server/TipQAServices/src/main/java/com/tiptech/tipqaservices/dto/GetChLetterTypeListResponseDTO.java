// LINT_TAG E9D6A13AC5AC4236CCCA208210C0EE342794D9CCF69E875D70AD341FAF585510
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChStandardLetter;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class GetChLetterTypeListResponseDTO extends BaseDTO {

    private List<ChStandardLetter> chLetterTypeList;

    public List<ChStandardLetter> getChLetterTypeList() {
        return chLetterTypeList;
    }

    public void setChLetterTypeList(List<ChStandardLetter> chLetterTypeList) {
        this.chLetterTypeList = chLetterTypeList;
    }

}
