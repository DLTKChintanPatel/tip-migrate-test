/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.WorkListResults;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SFSWorkListQueryResponseDTO extends BaseDTO {
    
    private List<WorkListResults> workListResults;

    public List<WorkListResults> getWorkListResults() {
        return workListResults;
    }

    public void setWorkListResults(List<WorkListResults> workListResults) {
        this.workListResults = workListResults;
    }
    
}
