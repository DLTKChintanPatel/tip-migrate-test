/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpCommCrit;
import com.tiptech.tipqadatamodel.domain.IpCommCritHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormIpCommonCriteriaResponseDTO extends BaseDTO{
    List<IpCommCrit> commonCriteriaList;
    List<IpCommCritHist> commonCriteriaHistList;
    public String isActiveList;

    public List<IpCommCrit> getCommonCriteriaList() {
        return commonCriteriaList;
    }

    public void setCommonCriteriaList(List<IpCommCrit> commonCriteriaList) {
        this.commonCriteriaList = commonCriteriaList;
    }

    public List<IpCommCritHist> getCommonCriteriaHistList() {
        return commonCriteriaHistList;
    }

    public void setCommonCriteriaHistList(List<IpCommCritHist> commonCriteriaHistList) {
        this.commonCriteriaHistList = commonCriteriaHistList;
    }

    public String getIsActiveList() {
        return isActiveList;
    }

    public void setIsActiveList(String isActiveList) {
        this.isActiveList = isActiveList;
    }
}
