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
public class StandardToolUsedResponseList extends BaseDTO{
    private List<StandardToolUsedObj> standardToolUsedList;

    public List<StandardToolUsedObj> getStandardToolUsedList() {
        return standardToolUsedList;
    }

    public void setStandardToolUsedList(List<StandardToolUsedObj> standardToolUsedList) {
        this.standardToolUsedList = standardToolUsedList;
    }
    
    
}
