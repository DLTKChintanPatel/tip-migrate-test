/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author aef
 * open nonconformance Serial Number List
 */
public class OpenNcSnListResponseDTO extends BaseDTO {
    private List<String> openNcList;

    public List<String> getOpenNcList() {
        return openNcList;
    }

    public void setOpenNcList(List<String> openNcList) {
        this.openNcList = openNcList;
    }
    
}
