/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class DefectCodeListResponseDTO extends BaseDTO{
    private List<GDefectCodes> gDefectCodes;

    public List<GDefectCodes> getgDefectCodes() {
        return gDefectCodes;
    }

    public void setgDefectCodes(List<GDefectCodes> gDefectCodes) {
        this.gDefectCodes = gDefectCodes;
    }
    
    
}
