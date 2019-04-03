/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtRrHeader;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class GageRRAnalysisObj extends GtRrHeader{
    private String toolDesc;
    private String toolType;

    public GageRRAnalysisObj(Object[] element) {
        this.gtrrsn = element[0] != null ? ((Number)element[0]).longValue() : 0;
        this.businessUnit = (String) element[1];
        this.customerName = (String) element[2];
        this.partNumber = (String) element[3];
        this.toolNum = (String) element[4];
        this.characteristic = (String) element[5];
        this.nominal = element[6] != null ? new BigDecimal(((Number)element[6]).longValue()) : BigDecimal.ZERO;
        this.tolerancePlus = element[7] != null ? new BigDecimal(((Number)element[7]).longValue()) : BigDecimal.ZERO;
        this.toleranceMinus = element[8] != null ? new BigDecimal(((Number)element[8]).longValue()) : BigDecimal.ZERO;
        this.dateModified = (Date) element[9];
        this.whoModified = (String) element[10];
        this.repEv = element[11] != null ? new BigDecimal(((Number)element[11]).longValue()) : BigDecimal.ZERO;
        this.repAv = element[12] != null ? new BigDecimal(((Number)element[12]).longValue()) : BigDecimal.ZERO;
        this.rr = element[13] != null ? new BigDecimal(((Number)element[13]).longValue()) : BigDecimal.ZERO;
        this.partPv = element[14] != null ? new BigDecimal(((Number)element[14]).longValue()) : BigDecimal.ZERO;
        this.totalTv = element[15] != null ? new BigDecimal(((Number)element[15]).longValue()) : BigDecimal.ZERO;
        this.eqpvar = element[16] != null ? new BigDecimal(((Number)element[16]).longValue()) : BigDecimal.ZERO;
        this.apprvari = element[17] != null ? new BigDecimal(((Number)element[17]).longValue()) : BigDecimal.ZERO;
        this.rrpercent = element[18] != null ? new BigDecimal(((Number)element[18]).longValue()) : BigDecimal.ZERO;
        this.partvari =  element[19] != null ? new BigDecimal(((Number)element[19]).longValue()) : BigDecimal.ZERO;
        this.eqptol = element[20] != null ? new BigDecimal(((Number)element[20]).longValue()) : BigDecimal.ZERO;
        this.apprtol = element[21] != null ? new BigDecimal(((Number)element[21]).longValue()) : BigDecimal.ZERO;
        this.rrpercenttol = element[22] != null ? new BigDecimal(((Number)element[22]).longValue()) : BigDecimal.ZERO;
        this.partvartol = element[23] != null ? new BigDecimal(((Number)element[23]).longValue()) : BigDecimal.ZERO;
        this.xbarbar = element[24] != null ? new BigDecimal(((Number)element[24]).longValue()) : BigDecimal.ZERO;
        this.rbarbar = element[25] != null ? new BigDecimal(((Number)element[25]).longValue()) : BigDecimal.ZERO;
        this.xucl = element[26] != null ? new BigDecimal(((Number)element[26]).longValue()) : BigDecimal.ZERO;
        this.xlcl = element[27] != null ? new BigDecimal(((Number)element[27]).longValue()) : BigDecimal.ZERO;
        this.rucl = element[28] != null ? new BigDecimal(((Number)element[28]).longValue()) : BigDecimal.ZERO;
        this.rlcl = element[29] != null ? new BigDecimal(((Number)element[29]).longValue()) : BigDecimal.ZERO;
        this.rp = element[30] != null ? new BigDecimal(((Number)element[30]).longValue()) : BigDecimal.ZERO;
        this.xdiff = element[31] != null ? new BigDecimal(((Number)element[31]).longValue()) : BigDecimal.ZERO;
        this.toolFamily = (String) element[32];
        this.gtRrHeaderPk = element[33] != null ? ((Number)element[33]).longValue() : 0;
        this.toolDesc = (String) element[34];
        this.toolType = (String) element[35];
    }
    
    

    public String getToolDesc() {
        return toolDesc;
    }

    public void setToolDesc(String toolDesc) {
        this.toolDesc = toolDesc;
    }

    public String getToolType() {
        return toolType;
    }

    public void setToolType(String toolType) {
        this.toolType = toolType;
    }

    
}
