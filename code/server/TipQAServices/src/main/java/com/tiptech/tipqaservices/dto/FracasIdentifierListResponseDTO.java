/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class FracasIdentifierListResponseDTO extends BaseDTO{
    private List<GFracasIdentifier> gFracasIdentifierList;
    private List<String> fracasIdentifierStringList;

    public List<GFracasIdentifier> getgFracasIdentifierList() {
        return gFracasIdentifierList;
    }

    public void setgFracasIdentifierList(List<GFracasIdentifier> gFracasIdentifierList) {
        this.gFracasIdentifierList = gFracasIdentifierList;
    }

    public List<String> getFracasIdentifierStringList() {
        return fracasIdentifierStringList;
    }

    public void setFracasIdentifierStringList(List<String> fracasIdentifierStringList) {
        this.fracasIdentifierStringList = fracasIdentifierStringList;
    }
    
    
}
