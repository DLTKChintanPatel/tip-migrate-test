// LINT_TAG 433B3B6F59072263CB231B9B6582B3F2CC591AEE3AE7E5AF6BCF55837C5C54AC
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
