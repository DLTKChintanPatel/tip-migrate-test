// LINT_TAG B68CAC459D1A5230771D968159DEE750F50452E9E6D8B4817F6241088DFF2E0E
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
