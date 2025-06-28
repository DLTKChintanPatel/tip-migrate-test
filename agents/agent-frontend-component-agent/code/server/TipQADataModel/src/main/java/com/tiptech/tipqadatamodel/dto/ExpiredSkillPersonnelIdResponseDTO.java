/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class ExpiredSkillPersonnelIdResponseDTO extends BaseDTO{
    private List<ExpiredSkillPersonnelIdInfoRespObj> expiredPersonnelIdList;

    public List<ExpiredSkillPersonnelIdInfoRespObj> getExpiredPersonnelIdList() {
        return expiredPersonnelIdList;
    }

    public void setExpiredPersonnelIdList(List<ExpiredSkillPersonnelIdInfoRespObj> expiredPersonnelIdList) {
        this.expiredPersonnelIdList = expiredPersonnelIdList;
    }
    
    
}
