/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import java.util.List;


public class PopupMigrationRequestDTO {
    
    private List<String> businessUnits;
    private List<Integer> popupIds;

    public List<String> getBusinessUnits() {
        return businessUnits;
    }

    public void setBusinessUnits(List<String> businessUnits) {
        this.businessUnits = businessUnits;
    }

    public List<Integer> getPopupIds() {
        return popupIds;
    }

    public void setPopupIds(List<Integer> popupIds) {
        this.popupIds = popupIds;
    }
}
