/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CalineCls;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CalineClsListDTO extends CaBaseDTO{
    private List<CalineCls> calineClsList;

    public List<CalineCls> getCalineClsList() {
        return calineClsList;
    }

    public void setCalineClsList(List<CalineCls> calineClsList) {
        this.calineClsList = calineClsList;
    }

   

}
