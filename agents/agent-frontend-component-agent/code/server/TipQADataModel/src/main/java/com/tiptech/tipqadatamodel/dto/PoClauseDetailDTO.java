// LINT_TAG E590382521C2ACBBCD911CBD058AC0F4818059C3A205B0AF86F2A153EA2A0D04
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author mob
 */
public class PoClauseDetailDTO extends BaseRequestDTO {
    private String clauseCode;
    private String clauseDesc;
    private Long clauseMtsn;
    private String clauseMemoText;
    private Long clauseAttachGrp;

    public PoClauseDetailDTO(Object[] obj) {
        super.setBusinessUnit((String) obj[0]);
        this.clauseCode = (String) obj[1];
        this.clauseDesc = (String) obj[2];
        this.clauseMtsn = (obj[3] != null) ? ((BigDecimal) obj[3]).longValue() : 0;
        this.clauseAttachGrp = (obj[4] != null) ? ((BigDecimal) obj[4]).longValue() : 0;
    }

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }

    public String getClauseDesc() {
        return clauseDesc;
    }

    public void setClauseDesc(String clauseDesc) {
        this.clauseDesc = clauseDesc;
    }

    public Long getClauseMtsn() {
        return clauseMtsn;
    }

    public void setClauseMtsn(Long clauseMtsn) {
        this.clauseMtsn = clauseMtsn;
    }

    public String getClauseMemoText() {
        return clauseMemoText;
    }

    public void setClauseMemoText(String clauseMemoText) {
        this.clauseMemoText = clauseMemoText;
    }

    public Long getClauseAttachGrp() {
        return clauseAttachGrp;
    }

    public void setClauseAttachGrp(Long clauseAttachGrp) {
        this.clauseAttachGrp = clauseAttachGrp;
    }
    
}
