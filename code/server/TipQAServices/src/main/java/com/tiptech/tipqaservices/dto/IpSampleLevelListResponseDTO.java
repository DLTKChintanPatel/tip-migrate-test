// LINT_TAG FB8BC89316932932C7B795D4E14BF137159D3FF296B8398904FDCDE3AEABA0CE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpSampLevel;
import com.tiptech.tipqadatamodel.domain.IpSampLevelHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class IpSampleLevelListResponseDTO extends BaseDTO{
    private List<IpSampLevel> ipSmapleLevelList;
    private List<IpSampLevelHist> ipSampleLevelHistList;

    public List<IpSampLevel> getIpSmapleLevelList() {
        return ipSmapleLevelList;
    }

    public void setIpSmapleLevelList(List<IpSampLevel> ipSmapleLevelList) {
        this.ipSmapleLevelList = ipSmapleLevelList;
    }

    public List<IpSampLevelHist> getIpSampleLevelHistList() {
        return ipSampleLevelHistList;
    }

    public void setIpSampleLevelHistList(List<IpSampLevelHist> ipSampleLevelHistList) {
        this.ipSampleLevelHistList = ipSampleLevelHistList;
    }
}
