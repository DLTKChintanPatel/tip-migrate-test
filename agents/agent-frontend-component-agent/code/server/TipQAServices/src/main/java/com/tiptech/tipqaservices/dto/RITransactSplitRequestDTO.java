// LINT_TAG 509322CC6066EE5FF99AEE894FECE90FCEAF455EDDC25D72837CF09C65972B46
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.dto.RequestDTO;
import java.math.BigDecimal;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class RITransactSplitRequestDTO extends RequestDTO {

    private long risn;
    private String businessUnit;
    private RiTransact sourceTransact;
    private BigDecimal splitAmount;

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public RiTransact getSourceTransact() {
        return sourceTransact;
    }

    public void setSourceTransact(RiTransact sourceTransact) {
        this.sourceTransact = sourceTransact;
    }

    public BigDecimal getSplitAmount() {
        return splitAmount;
    }

    public void setSplitAmount(BigDecimal splitAmount) {
        this.splitAmount = splitAmount;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        if(risn == 0) {
            message = addMessage(message, "\nRISN : ");
            message.append(risn);
        }
        if(sourceTransact == null || sourceTransact.getRiTransactPk() == 0) {
            message = addMessage(message, "\nSource Transact : no record");
        }
        if(splitAmount == null || BigDecimal.ZERO.compareTo(splitAmount) >= 0) {
            message = addMessage(message, "\nSplit Amount : ");
            message.append(splitAmount.toString());
        }
        return message;
    }
}
