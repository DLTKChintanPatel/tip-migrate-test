// LINT_TAG CAC3852609A19A52298E43AFBA162FCE0372B1F19A1F590C898444BFCB7840CF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GKeyword;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Ryali
 */
public class KeywordResponseDTO extends BaseDTO {

    //For Query
    private List<GKeyword> gKeywordList;

    //For updateRelation
    private GKeyword gKeyword;

    public KeywordResponseDTO() {
    }

    public GKeyword getGKeyword() {
        return gKeyword;
    }

    public void setGKeyword(GKeyword gKeyword) {
        this.gKeyword = gKeyword;
    }

    public List<GKeyword> getgKeywordList() {
        return gKeywordList;
    }

    public void setgKeywordList(List<GKeyword> gKeywordList) {
        this.gKeywordList = gKeywordList;
    }

}
