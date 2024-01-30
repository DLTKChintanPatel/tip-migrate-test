/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetCommodityCodesResponseDTO extends BaseDTO{
    private List<GCommCode> commodityCodeList;

    public List<GCommCode> getCommodityCodeList() {
        return commodityCodeList;
    }

    public void setCommodityCodeList(List<GCommCode> commodityCodeList) {
        this.commodityCodeList = commodityCodeList;
    }
    
    
}
