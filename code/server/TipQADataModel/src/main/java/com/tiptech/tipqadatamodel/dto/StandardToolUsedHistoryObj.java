// LINT_TAG 173C76D01D0CD686AED2A2EAB8440685BD2836726F04AB2320D789D3B34D881E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtCalStdUsedHist;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class StandardToolUsedHistoryObj extends GtCalStdUsedHist{
    private String toolDesc;
    
    public StandardToolUsedHistoryObj(Object[] element) {
        this.gtsn = element[0] != null ? ((Number)element[0]).longValue() : 0;
        this.toolNum = (String) element[1];
        this.businessUnit = (String) element[2];
        this.dateUsed = (Date) element[3];
        this.autoLoad = (String) element[4];
        this.appliesToInspection = (String) element[5];
        this.whoModified = (String) element[6];
        this.dateModified = (Date) element[7];
//        this.gtCalStdUsedPk = element[8] != null ? ((Number)element[8]).longValue() : 0;
        this.toolDesc = (String) element[10];
    }

    public String getToolDesc() {
        return toolDesc;
    }

    public void setToolDesc(String toolDesc) {
        this.toolDesc = toolDesc;
    }
    
    
}
