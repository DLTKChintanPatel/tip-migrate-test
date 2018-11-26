// LINT_TAG 49D85BA722EBDA16CD3B85FCDAE34748DC7A25CF3B4080A718D44DBE520239B2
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
public class KeywordListResponseDTO extends BaseDTO{
    
    private List<GKeyword> gKeywordList;

    public KeywordListResponseDTO() {
    }

    public List<GKeyword> getgKeywordList() {
        return gKeywordList;
    }

    public void setgKeywordList(List<GKeyword> gKeywordList) {
        this.gKeywordList = gKeywordList;
    }
    
    
    
}
