// LINT_TAG E758EAA97C2CF7D49453D342372C61EDB79FC6FCCD19B8ADFBCF24D0887FDD18
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtCommCrit;
import com.tiptech.tipqadatamodel.domain.GtCommCritHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class GtCommCritResponseDTO extends BaseDTO {
    
    private GtCommCrit commCrit;
    List<GtCommCrit> gtCommCritList;
    List<GtCommCritHist> gtCommCritHistList;

    public List<GtCommCrit> getGtCommCritList() {
        return gtCommCritList;
    }

    public void setGtCommCritList(List<GtCommCrit> gtCommCritList) {
        this.gtCommCritList = gtCommCritList;
    }
    
    
    public GtCommCrit getCommCrit() {
        return commCrit;
    }

    public void setCommCrit(GtCommCrit commCrit) {
        this.commCrit = commCrit;
    }

    public List<GtCommCritHist> getGtCommCritHistList() {
        return gtCommCritHistList;
    }

    public void setGtCommCritHistList(List<GtCommCritHist> gtCommCritHistList) {
        this.gtCommCritHistList = gtCommCritHistList;
    }
}
