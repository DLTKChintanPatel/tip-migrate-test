// LINT_TAG CE64A26EB8927D8396952DA777B2451A984FC932931DE73518975D4291AA9507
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
