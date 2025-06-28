/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmPgrpToCrit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetAmPartGroupToCommonCritListResponseDTO extends BaseDTO{
    private List<AmPgrpToCrit> partGroupToCommonCritList;

    public List<AmPgrpToCrit> getPartGroupToCommonCritList() {
        return partGroupToCommonCritList;
    }

    public void setPartGroupToCommonCritList(List<AmPgrpToCrit> partGroupToCommonCritList) {
        this.partGroupToCommonCritList = partGroupToCommonCritList;
    }
    
    
}
