/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ChSerialMaster;
import java.util.List;

/**
 *
 * @author cbp
 */
public class ChSerialProductListResponseDTO  extends BaseDTO{
    
    private List<ChSerialProductDTO> chSerialProductList;
    private List<ChSerialMaster> chSerialMasterList;

    public List<ChSerialProductDTO> getChSerialProductList() {
        return chSerialProductList;
    }

    public void setChSerialProductList(List<ChSerialProductDTO> chSerialProductList) {
        this.chSerialProductList = chSerialProductList;
    }

    public List<ChSerialMaster> getChSerialMasterList() {
        return chSerialMasterList;
    }

    public void setChSerialMasterList(List<ChSerialMaster> chSerialMasterList) {
        this.chSerialMasterList = chSerialMasterList;
    }
    
}
