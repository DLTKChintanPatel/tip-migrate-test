// LINT_TAG 671DD0FB201C86D6ED07DA081E901B8616FF91493F1721A0AB6F0C77E6F9CAC9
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
    private Boolean singleSelection;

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

public Boolean getSingleSelection() {
        return singleSelection;
    }

    public void setSingleSelection(Boolean singleSelection) {
        this.singleSelection = singleSelection;
    }
}
