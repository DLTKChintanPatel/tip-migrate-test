/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiSkipLotHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiSkipLotHistoryListResponseDTO extends BaseDTO{
    private List<RiSkipLotHist> riSkipLotHistList;

    public List<RiSkipLotHist> getRiSkipLotHistList() {
        return riSkipLotHistList;
    }

    public void setRiSkipLotHistList(List<RiSkipLotHist> riSkipLotHistList) {
        this.riSkipLotHistList = riSkipLotHistList;
    }
        
}
