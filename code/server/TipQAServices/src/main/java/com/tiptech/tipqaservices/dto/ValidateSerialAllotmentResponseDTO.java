/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class ValidateSerialAllotmentResponseDTO extends BaseDTO{
    private int unassignedSerialNums;
    private int avaliableSerialNums;

    public int getUnassignedSerialNums() {
        return unassignedSerialNums;
    }

    public void setUnassignedSerialNums(int unassignedSerialNums) {
        this.unassignedSerialNums = unassignedSerialNums;
    }

    public int getAvaliableSerialNums() {
        return avaliableSerialNums;
    }

    public void setAvaliableSerialNums(int avaliableSerialNums) {
        this.avaliableSerialNums = avaliableSerialNums;
    }

    
    
}
