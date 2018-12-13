/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author CSD5596
 */
public class GtCommToCritRequestListDTO extends BaseRequestDTO{
    private List<GtCommToCritRequestDTO> gtCommtoCritRequest;
    private String commRefNum;

    /**
     * @return the gtCommtoCritRequest
     */
    public List<GtCommToCritRequestDTO> getGtCommtoCritRequest() {
        return gtCommtoCritRequest;
    }

    /**
     * @param gtCommtoCritRequest the gtCommtoCritRequest to set
     */
    public void setGtCommtoCritRequest(List<GtCommToCritRequestDTO> gtCommtoCritRequest) {
        this.gtCommtoCritRequest = gtCommtoCritRequest;
    }

    /**
     * @return the commRefNum
     */
    public String getCommRefNum() {
        return commRefNum;
    }

    /**
     * @param commRefNum the commRefNum to set
     */
    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }
    
    
}
