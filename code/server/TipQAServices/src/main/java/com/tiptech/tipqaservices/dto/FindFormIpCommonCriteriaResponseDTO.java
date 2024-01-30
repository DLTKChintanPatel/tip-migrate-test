/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpCommCrit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormIpCommonCriteriaResponseDTO extends BaseDTO{
    List<IpCommCrit> commonCriteriaList;    

    public List<IpCommCrit> getCommonCriteriaList() {
        return commonCriteriaList;
    }

    public void setCommonCriteriaList(List<IpCommCrit> commonCriteriaList) {
        this.commonCriteriaList = commonCriteriaList;
    }
}
