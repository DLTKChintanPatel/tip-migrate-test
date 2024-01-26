/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class IpCommodityCodeToCommonCriteriaResponseListDTO  extends BaseDTO{
    private List<IpCommodityToCommonCritResponseDTO> ipCommodityToCommonCriteriaList;

    public IpCommodityCodeToCommonCriteriaResponseListDTO() {
    }
    
    

    public IpCommodityCodeToCommonCriteriaResponseListDTO(List<IpCommodityToCommonCritResponseDTO> ipCommodityToCommonCriteriaList) {
        this.ipCommodityToCommonCriteriaList = ipCommodityToCommonCriteriaList;
    }

    public List<IpCommodityToCommonCritResponseDTO> getIpCommodityToCommonCriteriaList() {
        return ipCommodityToCommonCriteriaList;
    }

    public void setIpCommodityToCommonCriteriaList(List<IpCommodityToCommonCritResponseDTO> ipCommodityToCommonCriteriaList) {
        this.ipCommodityToCommonCriteriaList = ipCommodityToCommonCriteriaList;
    }
   
    
}
