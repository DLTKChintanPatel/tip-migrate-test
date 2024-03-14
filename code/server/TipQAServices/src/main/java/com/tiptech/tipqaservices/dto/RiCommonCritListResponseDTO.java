// LINT_TAG 5A1F52BA88862145DECEB9B6DEC256F67A66F042B9898B7E93C36F167D9B8709
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCommCritHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiCommonCritListResponseDTO extends BaseDTO{
    private List<RiCommCrit> riCommCritList;
    private List<RiCommCritHist> riCommCritHistList;

    public List<RiCommCrit> getRiCommCritList() {
        return riCommCritList;
    }

    public void setRiCommCritList(List<RiCommCrit> riCommCritList) {
        this.riCommCritList = riCommCritList;
    }

    public List<RiCommCritHist> getRiCommCritHistList() {
        return riCommCritHistList;
    }

    public void setRiCommCritHistList(List<RiCommCritHist> riCommCritHistList) {
        this.riCommCritHistList = riCommCritHistList;
    }

    @Override
    public String toString() {
        return "RiCommonCritListResponseDTO{" + "riCommCritList=" + riCommCritList + ", riCommCritHistList=" + riCommCritHistList + '}';
    }
   
}
