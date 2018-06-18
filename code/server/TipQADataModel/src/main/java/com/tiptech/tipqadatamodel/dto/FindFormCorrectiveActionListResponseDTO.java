/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.dto.FindFormCorrectiveActionResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class FindFormCorrectiveActionListResponseDTO extends BaseDTO{
    private List<FindFormCorrectiveActionResponseDTO> correctiveActionList;

    public List<FindFormCorrectiveActionResponseDTO> getCorrectiveActionList() {
        return correctiveActionList;
    }

    public void setCorrectiveActionList(List<FindFormCorrectiveActionResponseDTO> correctiveActionList) {
        this.correctiveActionList = correctiveActionList;
    }
    
    
}
