// LINT_TAG 6FB9A740CCE53B33B0291AD60B2AD38522AA14CD4911C840E6B11D3ECF910DD7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiFirstArticle;
import java.util.List;

/**
 *
 * @author Anand
 */
public class RiFaiResultDTO extends BaseDTO{
    
    private List<RiFirstArticle> riFaiList;

    public List<RiFirstArticle> getRiFaiList() {
        return riFaiList;
    }

    public void setRiFaiList(List<RiFirstArticle> riFaiList) {
        this.riFaiList = riFaiList;
    }
    
    
}
