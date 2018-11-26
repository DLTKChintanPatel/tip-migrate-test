// LINT_TAG 5F1F6DD9948C2E6C7B1BBB3C33137F9E2FEB89F6A4079F6B2ACA5C54C264F290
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
