/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.FindFormLoginIdDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormLoginIdResponseDTO extends BaseDTO{
    private List<FindFormLoginIdDTO> loginIdList;

    private Long totalCount;

    public List<FindFormLoginIdDTO> getLoginIdList() {
        return loginIdList;
    }

    public void setLoginIdList(List<FindFormLoginIdDTO> loginIdList) {
        this.loginIdList = loginIdList;
    }

    public Long getTotalCount() { return totalCount; }

    public void setTotalCount(Long totalCount) { this.totalCount = totalCount; }
}
