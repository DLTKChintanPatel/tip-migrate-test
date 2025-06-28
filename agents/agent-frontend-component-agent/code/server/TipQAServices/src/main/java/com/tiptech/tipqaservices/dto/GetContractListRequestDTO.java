/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetContractListRequestDTO extends BaseDTO{
    private List<GProject> contractList;

    public List<GProject> getContractList() {
        return contractList;
    }

    public void setContractList(List<GProject> contractList) {
        this.contractList = contractList;
    }
    
}
