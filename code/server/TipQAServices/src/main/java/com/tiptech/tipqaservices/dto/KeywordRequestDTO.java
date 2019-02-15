// LINT_TAG 51B9C8A295A9E8A2958E52ABBDF8A7BFC534C051AB40C7EAF966C0A22A89A83A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GKeyword;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Ryali
 */
public class KeywordRequestDTO extends BaseRequestDTO {

    private boolean isNew;
    private String keyword;
    private GKeyword gKeyword;

    public GKeyword getGKeyword() {
        return gKeyword;
    }

    public void setGKeyword(GKeyword gKeyword) {
        this.gKeyword = gKeyword;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    

    public String getKeyword() {
        return keyword;
    }

    public void setKeyword(String keyword) {
        this.keyword = keyword;
    }
}
