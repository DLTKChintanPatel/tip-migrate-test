/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrdersPickList;
import java.util.List;

/**
 *
 * @author Anand
 */
public class WoPickListResponseDTO extends BaseDTO{
    
    private List<GWorkOrdersPickList> gWoPickList;

    public List<GWorkOrdersPickList> getgWoPickList() {
        return gWoPickList;
    }

    public void setgWoPickList(List<GWorkOrdersPickList> gWoPickList) {
        this.gWoPickList = gWoPickList;
    }
    
}
