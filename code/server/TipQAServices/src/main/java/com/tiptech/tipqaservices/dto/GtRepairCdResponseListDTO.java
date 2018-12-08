// LINT_TAG 88973A88C5BD7FC87CCFCECF58C6BE3E2D7CC94FC225F92336FCAF9ACC6F3003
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
public class GtRepairCdResponseListDTO extends BaseDTO {
    
    List<GtRepairCdResponseDTO> gtRepairCdList;

    public List<GtRepairCdResponseDTO> getGtRepairCdList() {
        return gtRepairCdList;
    }

    public void setGtRepairCdList(List<GtRepairCdResponseDTO> gtRepairCdList) {
        this.gtRepairCdList = gtRepairCdList;
    }
    
    
    
}
