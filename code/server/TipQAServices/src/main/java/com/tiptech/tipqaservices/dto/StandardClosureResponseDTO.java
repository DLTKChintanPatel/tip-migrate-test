/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GStandardClosure;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class StandardClosureResponseDTO extends BaseDTO{
    private List<GStandardClosure> standardClosure;

    public List<GStandardClosure> getStandardClosure() {
        return standardClosure;
    }

    public void setStandardClosure(List<GStandardClosure> standardClosure) {
        this.standardClosure = standardClosure;
    }


    
}
