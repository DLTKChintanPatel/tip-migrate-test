/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CalineDListDTO extends BaseDTO{
    private List<CalineD> caLineDList;

    public List<CalineD> getCaLineDList() {
        return caLineDList;
    }

    public void setCaLineDList(List<CalineD> caLineDList) {
        this.caLineDList = caLineDList;
    }
}
