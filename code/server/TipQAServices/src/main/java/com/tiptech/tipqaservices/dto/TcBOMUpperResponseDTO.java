/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnBomUpper;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class TcBOMUpperResponseDTO extends BaseDTO{
    private List<SnBomUpper> snBOMUpperList;

    public List<SnBomUpper> getSnBOMUpperList() {
        return snBOMUpperList;
    }

    public void setSnBOMUpperList(List<SnBomUpper> snBOMUpperList) {
        this.snBOMUpperList = snBOMUpperList;
    }
    
}
