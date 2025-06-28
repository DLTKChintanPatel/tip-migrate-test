/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GageRRAnalysisQueryResonseDTO extends BaseDTO{
    private List<GageRRAnalysisObj> gageRRAnalysisList;

    public List<GageRRAnalysisObj> getGageRRAnalysisList() {
        return gageRRAnalysisList;
    }

    public void setGageRRAnalysisList(List<GageRRAnalysisObj> gageRRAnalysisList) {
        this.gageRRAnalysisList = gageRRAnalysisList;
    }
    
    
}
