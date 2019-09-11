// LINT_TAG 93497B4FDDABA295A7DC3FC5FCFD848D933249AB87104ADFAB1F0F7E1BDCDB6B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SrQicRanks;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */
public class SrQICRanksPreviewDTO {
    private String siteCode;
    private List<SrQicRanks> srQicRanks = new ArrayList<>();

    public SrQICRanksPreviewDTO(String siteCode, List<SrQicRanks> srQicRanks) {
        this.siteCode = siteCode;
        this.srQicRanks = srQicRanks;
    }

    public SrQICRanksPreviewDTO(String siteCode) {
        this.siteCode = siteCode;
    }

    public SrQICRanksPreviewDTO() {
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public List<SrQicRanks> getSrQicRanks() {
        return srQicRanks;
    }

    public void setSrQicRanks(List<SrQicRanks> srQicRanks) {
        this.srQicRanks = srQicRanks;
    }
    
    public void addSrQicRanks(SrQicRanks srQicRanks) {
        this.srQicRanks.add(srQicRanks);
    }
}
