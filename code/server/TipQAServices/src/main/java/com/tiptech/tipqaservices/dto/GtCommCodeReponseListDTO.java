// LINT_TAG A2E23A2B06BE88BECF2D665172954D3583AFB78EA8CC129CF3E639E3175395E5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class GtCommCodeReponseListDTO extends BaseDTO{
    
    List<GtCommCodeReponseDTO> gtCommCodeList;

    public List<GtCommCodeReponseDTO> getGtCommCodeList() {
        return gtCommCodeList;
    }

    public void setGtCommCodeList(List<GtCommCodeReponseDTO> gtCommCodeList) {
        this.gtCommCodeList = gtCommCodeList;
    }
    
    
    
}
