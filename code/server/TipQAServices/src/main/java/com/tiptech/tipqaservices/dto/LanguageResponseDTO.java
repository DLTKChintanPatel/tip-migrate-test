/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LanguageListDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class LanguageResponseDTO extends BaseDTO{
    
    private List<LanguageListDTO> langList;

    public List<LanguageListDTO> getLangList() {
        return langList;
    }

    public void setLangList(List<LanguageListDTO> langList) {
        this.langList = langList;
    }
    
            

}
