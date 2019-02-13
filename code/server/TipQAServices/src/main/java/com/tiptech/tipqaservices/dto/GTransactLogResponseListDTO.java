/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author CSD5600
 */
public class GTransactLogResponseListDTO extends BaseDTO{
    
    private List<GTransactLogResponseDTO> gtransactLogList;
  

//    public List<GTransactLog> getGtransactLogList() {
//        return gtransactLogList;
//    }
//
//    public void setGtransactLogList(List<GTransactLog> gtransactLogList) {
//        this.gtransactLogList = gtransactLogList;
//    }

    public List<GTransactLogResponseDTO> getGtransactLogList() {
        return gtransactLogList;
    }

    public void setGtransactLogList(List<GTransactLogResponseDTO> gtransactLogList) {
        this.gtransactLogList = gtransactLogList;
    }
   
    
    
    
}
