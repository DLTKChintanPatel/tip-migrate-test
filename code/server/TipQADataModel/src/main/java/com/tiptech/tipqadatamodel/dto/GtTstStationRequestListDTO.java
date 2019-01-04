/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.dao.BaseDAO;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class GtTstStationRequestListDTO extends BaseDAO {

    private String toolNum;
    private List<GtTstStationRequestDTO> gtTstStationRequestList;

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
     * @return the gtTstStationRequestList
     */
    public List<GtTstStationRequestDTO> getGtTstStationRequestList() {
        return gtTstStationRequestList;
    }

    /**
     * @param gtTstStationRequestList the gtTstStationRequestList to set
     */
    public void setGtTstStationRequestList(List<GtTstStationRequestDTO> gtTstStationRequestList) {
        this.gtTstStationRequestList = gtTstStationRequestList;
    }

}
