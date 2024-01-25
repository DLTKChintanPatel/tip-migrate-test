/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GPartGroup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetPartGroupResponseDTO extends BaseDTO{
    private List<GPartGroup> partGroupList;

    public List<GPartGroup> getPartGroupList() {
        return partGroupList;
    }

    public void setPartGroupList(List<GPartGroup> partGroupList) {
        this.partGroupList = partGroupList;
    }
    
    
}
