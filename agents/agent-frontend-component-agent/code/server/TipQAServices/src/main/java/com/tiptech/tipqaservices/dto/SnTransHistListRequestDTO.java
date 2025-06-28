/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SnTransHistListRequestDTO extends BaseRequestDTO{
    private String partNumber;
    private String serialNumber;
    private List<SnTransHist> snTransHistList;
    
    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public List<SnTransHist> getSnTransHistList() {
        return snTransHistList;
    }

    public void setSnTransHistList(List<SnTransHist> snTransHistList) {
        this.snTransHistList = snTransHistList;
    }
    
    
}
