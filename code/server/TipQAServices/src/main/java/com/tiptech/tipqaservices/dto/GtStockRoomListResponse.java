// LINT_TAG 6A70911C27488153A1448940927C2E0F99BECAF53D768A3C050955EE3C0C05C1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class GtStockRoomListResponse extends BaseDTO{
    
    private List<AcGtAccess> gtAccess;

    public List<AcGtAccess> getGtAccess() {
        return gtAccess;
    }

    public void setGtAccess(List<AcGtAccess> gtAccess) {
        this.gtAccess = gtAccess;
    }

    @Override
    public String toString() {
        return "GtStockRoomListResponse{" + "gtAccess=" + gtAccess + '}';
    }
    

}
