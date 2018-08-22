// LINT_TAG 4E6CD257C1094CC1F078F5CDF3FC5483DF92106819728AE226DEEDE9D13AF015
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import java.util.List;
import java.util.Map;

/**
 *
 * @author Paul
 */
public class SFEWorkOrderListResponseDTO extends BaseDTO {

    private List<SFEWorkOrderDTO> list;
    private Map<String, CustomDataFieldDTO> customDataFields;

    public SFEWorkOrderListResponseDTO () {
    }

    public List<SFEWorkOrderDTO> getList () {
        return list;
    }

    public void setList ( List<SFEWorkOrderDTO> list ) {
        this.list = list;
    }

    public Map<String, CustomDataFieldDTO> getCustomDataFields() {
        return customDataFields;
    }

    public void setCustomDataFields(Map<String, CustomDataFieldDTO> customDataFields) {
        this.customDataFields = customDataFields;
    }
    
}
