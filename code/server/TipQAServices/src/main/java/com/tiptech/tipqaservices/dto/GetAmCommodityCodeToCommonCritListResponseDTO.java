/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmCommToCrit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetAmCommodityCodeToCommonCritListResponseDTO extends BaseDTO{
    private List<AmCommToCrit> commodityToCommonCritList;

    public List<AmCommToCrit> getCommodityToCommonCritList() {
        return commodityToCommonCritList;
    }

    public void setCommodityToCommonCritList(List<AmCommToCrit> commodityToCommonCritList) {
        this.commodityToCommonCritList = commodityToCommonCritList;
    }
    
}
