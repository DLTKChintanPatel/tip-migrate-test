/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CalineCaCoListDTO extends CaBaseDTO{
    private List<CalineCaCo> calineCaCoList;

    public List<CalineCaCo> getCalineCaCoList() {
        return calineCaCoList;
    }

    public void setCalineCaCoList(List<CalineCaCo> calineCaCoList) {
        this.calineCaCoList = calineCaCoList;
    }
    
}
