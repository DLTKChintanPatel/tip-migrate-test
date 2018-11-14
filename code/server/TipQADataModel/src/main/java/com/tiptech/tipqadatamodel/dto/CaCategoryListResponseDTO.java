// LINT_TAG DDF43F48498917B75002151E06D098638B6F9FCCB0837BB5BD67223DC7B18A19
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.CaCategory;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CaCategoryListResponseDTO extends BaseDTO {
    
    private List<CaCategory> caCategoryList;

    public List<CaCategory> getCaCategoryList() {
        return caCategoryList;
    }

    public void setCaCategoryList(List<CaCategory> caCategoryList) {
        this.caCategoryList = caCategoryList;
    }
}
