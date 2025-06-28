/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormWorkCenterResponseDTO extends BaseDTO{
    
    private List<GWorkCenter> workCenterList;

    public List<GWorkCenter> getWorkCenterList() {
        return workCenterList;
    }

    public void setWorkCenterList(List<GWorkCenter> workCenterList) {
        this.workCenterList = workCenterList;
    }
}
