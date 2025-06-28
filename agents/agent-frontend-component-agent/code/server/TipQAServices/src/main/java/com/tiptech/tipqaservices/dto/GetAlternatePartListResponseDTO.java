/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GAltItem;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetAlternatePartListResponseDTO extends BaseDTO{
    private List<GAltItem> gAltnatePartList;

    public List<GAltItem> getgAltnatePartList() {
        return gAltnatePartList;
    }

    public void setgAltnatePartList(List<GAltItem> gAltnatePartList) {
        this.gAltnatePartList = gAltnatePartList;
    }
    
    
}
