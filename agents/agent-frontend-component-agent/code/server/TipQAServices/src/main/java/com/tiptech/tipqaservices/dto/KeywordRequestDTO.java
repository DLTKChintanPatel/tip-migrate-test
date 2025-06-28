// LINT_TAG 451589D19A6F89C5B50C66A10C019858CBA5BCAFC3EFE31E5092467191509B81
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
    private boolean isReactivating;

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

    public boolean isIsReactivating() { return isReactivating;}

    public void setIsReactivating(boolean reactivating) { isReactivating = reactivating;}
}
