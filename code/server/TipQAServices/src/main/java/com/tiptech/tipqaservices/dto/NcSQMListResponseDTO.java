/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.dto.NcSQMListDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcSQMListResponseDTO extends NcBaseDTO{
    private List<NcSQMListDTO> ncList;
    private NcPwadmin ncPwadmin;
    private Long totalCount;

    public List<NcSQMListDTO> getNcList() {
        return ncList;
    }

    public void setNcList(List<NcSQMListDTO> ncList) {
        this.ncList = ncList;
    }

    public NcPwadmin getNcPwadmin() {
        return ncPwadmin;
    }

    public void setNcPwadmin(NcPwadmin ncPwadmin) {
        this.ncPwadmin = ncPwadmin;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }
}
