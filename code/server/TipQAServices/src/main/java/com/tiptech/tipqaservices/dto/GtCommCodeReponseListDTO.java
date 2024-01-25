// LINT_TAG 8AFAB335E24EB726A6076080296834230DA095F3BEE30FA6315976E085C73709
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
