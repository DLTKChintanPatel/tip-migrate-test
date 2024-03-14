/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GOperationHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class OperationCodeAuditTrailResponseDTO extends BaseDTO{
    private List<GOperationHist> gOperationHistList;

    public List<GOperationHist> getgOperationHistList() {
        return gOperationHistList;
    }

    public void setgOperationHistList(List<GOperationHist> gOperationHistList) {
        this.gOperationHistList = gOperationHistList;
    }
    
}
