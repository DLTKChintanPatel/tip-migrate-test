/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SnUpperLevelListRepsonseDTO extends BaseDTO{
    private List<SnUpperLevel> snUpperLevelHistList;

    public List<SnUpperLevel> getSnUpperLevelHistList() {
        return snUpperLevelHistList;
    }

    public void setSnUpperLevelHistList(List<SnUpperLevel> snUpperLevelHistList) {
        this.snUpperLevelHistList = snUpperLevelHistList;
    }
    
}
