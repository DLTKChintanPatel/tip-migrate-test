/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class GtStdUsedRequestListDTO extends BaseDTO{
    
    private String toolNum;
    private String businessUnit;
    private List <GtStdUsedRequestDTO> gtStdUsedRequestList;

    /**
     * @return the toolNum
     */
    public String getToolNum() {
        return toolNum;
    }

    /**
     * @param toolNum the toolNum to set
     */
    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    /**
     * @return the gtStdUsedRequestList
     */
    public List <GtStdUsedRequestDTO> getGtStdUsedRequestList() {
        return gtStdUsedRequestList;
    }

    /**
     * @param gtStdUsedRequestList the gtStdUsedRequestList to set
     */
    public void setGtStdUsedRequestList(List <GtStdUsedRequestDTO> gtStdUsedRequestList) {
        this.gtStdUsedRequestList = gtStdUsedRequestList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
