// LINT_TAG 4C5A66EF4FD37DB1913616005215CD276C3A76BF4F9EB15AF4122A0EA40623FE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.SpcSubgroupDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class SpcSubgroupListResponseDTO extends BaseDTO {
    private List<SpcSubgroupDTO> spcSubgroupList;

    public List<SpcSubgroupDTO> getSpcSubgroupList() {
        return spcSubgroupList;
    }

    public void setSpcSubgroupList(List<SpcSubgroupDTO> spcSubgroupList) {
        this.spcSubgroupList = spcSubgroupList;
    }
}
