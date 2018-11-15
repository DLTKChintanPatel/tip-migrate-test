// LINT_TAG 8848213E761A78CBD450B18C6EE3AB0A4F25690FBA9C777CC5F64F2FE973C26E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class AmTypeListResponseDTO extends BaseDTO{
    
    List<AmType> amTypes;

    public List<AmType> getAmTypes() {
        return amTypes;
    }

    public void setAmTypes(List<AmType> amTypes) {
        this.amTypes = amTypes;
    }
    
}
