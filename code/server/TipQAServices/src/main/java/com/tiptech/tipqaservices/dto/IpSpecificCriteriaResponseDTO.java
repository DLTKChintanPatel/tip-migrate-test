/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class IpSpecificCriteriaResponseDTO extends BaseDTO{
    private List<IpCriteria> ipCriteriaList;

    public List<IpCriteria> getIpCriteriaList() {
        return ipCriteriaList;
    }

    public void setIpCriteriaList(List<IpCriteria> ipCriteriaList) {
        this.ipCriteriaList = ipCriteriaList;
    }
    
}
