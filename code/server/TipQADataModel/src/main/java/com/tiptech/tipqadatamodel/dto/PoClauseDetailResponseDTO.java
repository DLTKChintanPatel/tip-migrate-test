// LINT_TAG 329878B3B688A5792CC099A9AACD252F6BC8AB226C95EF25E68B6319E9C9DB85
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author mob
 */
public class PoClauseDetailResponseDTO extends BaseRequestDTO {
    private Long poLineMtsn;
    private String poLineMemoText;
    private Long poLineAttachGrp;
    private Long poHeaderMtsn;
    private String poHeaderMemoText;
    private List<PoClauseDetailDTO> poClauseDetailList;

    public Long getPoLineMtsn() {
        return poLineMtsn;
    }

    public void setPoLineMtsn(Long poLineMtsn) {
        this.poLineMtsn = poLineMtsn;
    }

    public String getPoLineMemoText() {
        return poLineMemoText;
    }

    public void setPoLineMemoText(String poLineMemoText) {
        this.poLineMemoText = poLineMemoText;
    }

    public Long getPoLineAttachGrp() {
        return poLineAttachGrp;
    }

    public void setPoLineAttachGrp(Long poLineAttachGrp) {
        this.poLineAttachGrp = poLineAttachGrp;
    }

    public Long getPoHeaderMtsn() {
        return poHeaderMtsn;
    }

    public void setPoHeaderMtsn(Long poHeaderMtsn) {
        this.poHeaderMtsn = poHeaderMtsn;
    }

    public String getPoHeaderMemoText() {
        return poHeaderMemoText;
    }

    public void setPoHeaderMemoText(String poHeaderMemoText) {
        this.poHeaderMemoText = poHeaderMemoText;
    }

    public List<PoClauseDetailDTO> getPoClauseDetailList() {
        return poClauseDetailList;
    }

    public void setPoClauseDetailList(List<PoClauseDetailDTO> poClauseDetailList) {
        this.poClauseDetailList = poClauseDetailList;
    }


}
