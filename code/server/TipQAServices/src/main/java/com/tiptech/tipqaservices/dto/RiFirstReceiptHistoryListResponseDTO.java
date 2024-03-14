// LINT_TAG 75A311BB3DA226A377D82AE7E31E781793DF46EE75E7FB2CA50B045052A8EE32
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiFirstRcptHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiFirstReceiptHistoryListResponseDTO extends BaseDTO{
    private List<RiFirstRcptHist> riFirstRcptHistList;

    public List<RiFirstRcptHist> getRiFirstRcptHistList() {
        return riFirstRcptHistList;
    }

    public void setRiFirstRcptHistList(List<RiFirstRcptHist> riFirstRcptHistList) {
        this.riFirstRcptHistList = riFirstRcptHistList;
    }
    
}
