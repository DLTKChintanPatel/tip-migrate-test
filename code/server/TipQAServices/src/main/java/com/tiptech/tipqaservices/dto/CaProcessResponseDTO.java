/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CaProcessResponseDTO extends BaseDTO{
    
    private Correct caRecord;
    private List<CalineCaCo> calineCaCo;

    public Correct getCaRecord() {
        return caRecord;
    }

    public void setCaRecord(Correct caRecord) {
        this.caRecord = caRecord;
    }

    public List<CalineCaCo> getCalineCaCo() {
        return calineCaCo;
    }

    public void setCalineCaCo(List<CalineCaCo> calineCaCo) {
        this.calineCaCo = calineCaCo;
    }

}
