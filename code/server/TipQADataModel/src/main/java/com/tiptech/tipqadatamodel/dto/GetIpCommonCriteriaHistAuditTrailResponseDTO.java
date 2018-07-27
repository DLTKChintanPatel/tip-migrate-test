// LINT_TAG 6F5C87327272FD3714445EBAC57886593225DB6B748AADE7B6671E3388A5F456
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.IpCommCrit;
import com.tiptech.tipqadatamodel.domain.IpCommCritHist;
import java.util.List;

/**
 *
 * @author tab
 */
public class GetIpCommonCriteriaHistAuditTrailResponseDTO  extends BaseDTO{
    private List<IpCommCrit> ipCommonCriteriaList;
    private List<IpCommCritHist> ipCommonCriteriaHistList;

    public GetIpCommonCriteriaHistAuditTrailResponseDTO() {
    }

    public GetIpCommonCriteriaHistAuditTrailResponseDTO(List<IpCommCrit> ipCommonCriteriaList, List<IpCommCritHist> ipCommonCriteriaHistList) {
        this.ipCommonCriteriaList = ipCommonCriteriaList;
        this.ipCommonCriteriaHistList = ipCommonCriteriaHistList;
    }

    public List<IpCommCritHist> getIpCommonCriteriaHistList() {
        return ipCommonCriteriaHistList;
    }

    public void setIpCommonCriteriaHistList(List<IpCommCritHist> ipCommonCriteriaHistList) {
        this.ipCommonCriteriaHistList = ipCommonCriteriaHistList;
    }

    public List<IpCommCrit> getIpCommonCriteriaList() {
        return ipCommonCriteriaList;
    }

    public void setIpCommonCriteriaList(List<IpCommCrit> ipCommonCriteriaList) {
        this.ipCommonCriteriaList = ipCommonCriteriaList;
    } 
    
}
