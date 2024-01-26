// LINT_TAG C59F6AC79ACD828123A49A4FD1D3DFC082709B9461C352F7610A7D5EC4748229
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiFirstArticle;

import java.util.List;

/**
 * @author Anand
 */
public class RiFaiResultDTO extends BaseDTO {

    private List<RiFirstArticle> riFaiList;

    public RiFaiResultDTO() {
    }

    public List<RiFirstArticle> getRiFaiList() {
        return riFaiList;
    }

    public void setRiFaiList(List<RiFirstArticle> riFaiList) {
        this.riFaiList = riFaiList;
    }

}
