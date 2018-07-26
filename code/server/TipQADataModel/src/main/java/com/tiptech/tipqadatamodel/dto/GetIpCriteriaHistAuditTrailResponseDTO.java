/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.IpCriteria;
import com.tiptech.tipqadatamodel.domain.IpCriteriaHist;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetIpCriteriaHistAuditTrailResponseDTO  extends BaseDTO{
    private List<IpCriteria> ipCriteriaList;
    private List<IpCriteriaHist> ipCriteriaHistList;

    public GetIpCriteriaHistAuditTrailResponseDTO() {
    }
    
    

    public GetIpCriteriaHistAuditTrailResponseDTO(List<IpCriteria> ipCriteriaList, List<IpCriteriaHist> ipCriteriaHistList) {
        this.ipCriteriaList = ipCriteriaList;
        this.ipCriteriaHistList = ipCriteriaHistList;
    }
    
    

    public List<IpCriteriaHist> getIpCriteriaHistList() {
        return ipCriteriaHistList;
    }

    public void setIpCriteriaHistList(List<IpCriteriaHist> ipCriteriaHistList) {
        this.ipCriteriaHistList = ipCriteriaHistList;
    }

    public List<IpCriteria> getIpCriteriaList() {
        return ipCriteriaList;
    }

    public void setIpCriteriaList(List<IpCriteria> ipCriteriaList) {
        this.ipCriteriaList = ipCriteriaList;
    } 
    
}
