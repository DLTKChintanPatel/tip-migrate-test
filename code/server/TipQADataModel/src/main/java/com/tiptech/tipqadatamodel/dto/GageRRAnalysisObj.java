// LINT_TAG C64821837ABC32CD78D72B2C05D8FFEE02F01C3DE70FD5AC34B5317E53A7EB27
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
public class GageRRAnalysisObj extends GtRrHeader {

    private String toolDesc;
    private String toolType;

    public GageRRAnalysisObj() {
    }

    public GageRRAnalysisObj(Object[] element) {
        this.gtrrsn = element[0] != null ? ((Number)element[0]).longValue() : 0;
        this.businessUnit = (String)element[1];
        this.customerName = (String)element[2];
        this.partNumber = (String)element[3];
        this.toolNum = (String)element[4];
        this.characteristic = (String)element[5];
        this.nominal = element[6] != null ? (BigDecimal)element[6] : null;
        this.tolerancePlus = element[7] != null ? (BigDecimal)element[7] : null;
        this.toleranceMinus = element[8] != null ? (BigDecimal)element[8] : null;
        this.dateModified = (Date)element[9];
        this.whoModified = (String)element[10];
        this.repEv = element[11] != null ? (BigDecimal)element[11] : null;
        this.repAv = element[12] != null ? (BigDecimal)element[12] : null;
        this.rr = element[13] != null ? (BigDecimal)element[13] : null;
        this.partPv = element[14] != null ? (BigDecimal)element[14] : null;;
        this.totalTv = element[15] != null ?(BigDecimal)element[15] : null;
        this.eqpvar = element[16] != null ? (BigDecimal)element[16] : null;
        this.apprvari = element[17] != null ? (BigDecimal)element[17] : null;
        this.rrpercent = element[18] != null ? (BigDecimal)element[18] : null;
        this.partvari = element[19] != null ? (BigDecimal)element[19] : null;
        this.eqptol = element[20] != null ? (BigDecimal)element[20] : null;
        this.apprtol = element[21] != null ? (BigDecimal)element[21] : null;
        this.rrpercenttol = element[22] != null ? (BigDecimal)element[22] : null;
        this.partvartol = element[23] != null ? (BigDecimal)element[23] : null;
        this.xbarbar = element[24] != null ? (BigDecimal)element[24] : null;
        this.rbarbar = element[25] != null ? (BigDecimal)element[25] : null;
        this.xucl = element[26] != null ? (BigDecimal)element[26] : null;
        this.xlcl = element[27] != null ? (BigDecimal)element[27] : null;
        this.rucl = element[28] != null ? (BigDecimal)element[28] : null;
        this.rlcl = element[29] != null ? (BigDecimal)element[29] : null;
        this.rp = element[30] != null ? (BigDecimal)element[30] : null;
        this.xdiff = element[31] != null ? (BigDecimal)element[31] : null;
        this.toolFamily = (String)element[32];
        this.gtRrHeaderPk = element[33] != null ? ((Number)element[33]).longValue() : 0;
        this.toolDesc = (String)element[34];
        this.toolType = (String)element[35];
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
