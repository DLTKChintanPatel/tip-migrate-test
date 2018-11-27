// LINT_TAG 91FC744465A1D4B6834B12E8C9F4CE4EADBEA270305610ABC749953ACDBC86E0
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
public class GtStockRoomResponseListDTO extends BaseDTO {
    
     List<GtStockRoomResponseDTO> gtStockRoomList;

    public List<GtStockRoomResponseDTO> getGtStockRoomList() {
        return gtStockRoomList;
    }

    public void setGtStockRoomList(List<GtStockRoomResponseDTO> gtStockRoomList) {
        this.gtStockRoomList = gtStockRoomList;
    }
     
     
    
}
