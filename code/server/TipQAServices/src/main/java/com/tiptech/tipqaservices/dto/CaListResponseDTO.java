/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.dto.CAListResultDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CaListResponseDTO extends BaseDTO {
    
    private List<CAListResultDTO> correctiveActionResponseDTO;
    private CaPwadmin caPwadmin;
    
    public List<CAListResultDTO> getCAResponseDTO() {
        return correctiveActionResponseDTO;
    }

    private Long totalCount;

    public void setCAResponseDTO(List<CAListResultDTO> caResponseDTO) {
        this.correctiveActionResponseDTO = caResponseDTO;
    }

    public CaPwadmin getCaPwadmin() {
        return caPwadmin;
    }

    public void setCaPwadmin(CaPwadmin caPwadmin) {
        this.caPwadmin = caPwadmin;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }
}
