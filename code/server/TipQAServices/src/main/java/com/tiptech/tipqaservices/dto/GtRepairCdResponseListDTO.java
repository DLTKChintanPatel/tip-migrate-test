// LINT_TAG EC81B5344CDE015666F5EFD4189D1B1A462E8125966A4EB9005148AAA3545D9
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
