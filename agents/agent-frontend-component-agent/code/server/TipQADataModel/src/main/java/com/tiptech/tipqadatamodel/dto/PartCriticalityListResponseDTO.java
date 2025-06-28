// LINT_TAG BFF11D24AB93FC8628151AD8685A9666A18663F2D894D6D124A7CDC159812910
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GPartCriticality;
import java.util.List;

/**
 *
 * @author rs
 */
public class PartCriticalityListResponseDTO extends BaseDTO{
    private List<GPartCriticality> partCriticalityList;

    public List<GPartCriticality> getPartCriticalityList() {
        return partCriticalityList;
    }

    public void setPartCriticalityList(List<GPartCriticality> partCriticalityList) {
        this.partCriticalityList = partCriticalityList;
    }
}
