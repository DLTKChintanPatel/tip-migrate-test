/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.DmTypeHist;
import java.util.List;

/**
 *
 * @author CSD5597
 */
public class DmTypeHistoryResponseDTO extends BaseDTO{
    
    private List<DmTypeHist> dmTypeHistList;

    public List<DmTypeHist> getDmTypeHistList() {
        return dmTypeHistList;
    }

    public void setDmTypeHistList(List<DmTypeHist> dmTypeHistList) {
        this.dmTypeHistList = dmTypeHistList;
    }
}
