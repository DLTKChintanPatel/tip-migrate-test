/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtToolLimitations;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class AssetLimitationResponseDTO extends BaseDTO {

    private List<GtToolLimitations> gtToolLimitationsList;
    private GtToolLimitations gtToolLimitations;

    public List<GtToolLimitations> getGtToolLimitationsList() {
        return gtToolLimitationsList;
    }

    public void setGtToolLimitationsList(List<GtToolLimitations> gtToolLimitationsList) {
        this.gtToolLimitationsList = gtToolLimitationsList;
    }

    public GtToolLimitations getGtToolLimitations() {
        return gtToolLimitations;
    }

    public void setGtToolLimitations(GtToolLimitations gtToolLimitations) {
        this.gtToolLimitations = gtToolLimitations;
    }

}
