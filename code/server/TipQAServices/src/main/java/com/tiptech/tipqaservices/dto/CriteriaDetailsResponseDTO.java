// LINT_TAG 7A047D693FDA5D78CBE2CA75F245B40EED46B119DCD8EDB9FB3171FBDDEDA1FB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.math.BigDecimal;
import java.util.Objects;

/**
 *
 * @author Dhaivat
 */
public class CriteriaDetailsResponseDTO extends BaseDTO {
    
    private AmResult amResult;
    private String critDesc;
    private long instMtsn;
    private long attachmentGrp;
    private BigDecimal minScore;
    private BigDecimal maxScore;
    private BigDecimal weight;
    private String passFailRequired;
    private String processCode;
    private long rowOrder;
    private String rStatus;

    public AmResult getAmResult() {
        return amResult;
    }

    public void setAmResult(AmResult amResult) {
        this.amResult = amResult;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public long getInstMtsn() {
        return instMtsn;
    }

    public void setInstMtsn(long instMtsn) {
        this.instMtsn = instMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public BigDecimal getMinScore() {
        return minScore;
    }

    public void setMinScore(BigDecimal minScore) {
        this.minScore = minScore;
    }

    public BigDecimal getMaxScore() {
        return maxScore;
    }

    public void setMaxScore(BigDecimal maxScore) {
        this.maxScore = maxScore;
    }

    public BigDecimal getWeight() {
        return weight;
    }

    public void setWeight(BigDecimal weight) {
        this.weight = weight;
    }

    public String getPassFailRequired() {
        return passFailRequired;
    }

    public void setPassFailRequired(String passFailRequired) {
        this.passFailRequired = passFailRequired;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public long getRowOrder() {
        return rowOrder;
    }

    public void setRowOrder(long rowOrder) {
        this.rowOrder = rowOrder;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    @Override
    public String toString() {
        return "CriteriaDetailsResponseDTO{" + "amResult=" + amResult + ", critDesc=" + critDesc + ", instMtsn=" + instMtsn + ", attachmentGrp=" + attachmentGrp + ", minScore=" + minScore + ", maxScore=" + maxScore + ", weight=" + weight + ", passFailRequired=" + passFailRequired + ", processCode=" + processCode + ", rowOrder=" + rowOrder + '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (o == null || getClass() != o.getClass()) {
            return false;
        }
        CriteriaDetailsResponseDTO that = (CriteriaDetailsResponseDTO) o;
        return instMtsn == that.instMtsn &&
                attachmentGrp == that.attachmentGrp &&
                //rowOrder == that.rowOrder &&
                Objects.equals(amResult, that.amResult) &&
                Objects.equals(critDesc, that.critDesc) &&
                Objects.equals(minScore, that.minScore) &&
                Objects.equals(maxScore, that.maxScore) &&
                Objects.equals(weight, that.weight) &&
                Objects.equals(passFailRequired, that.passFailRequired)
                //&&
                //Objects.equals(processCode, that.processCode)
                ;
    }

    @Override
    public int hashCode() {
        return Objects.hash(amResult, critDesc, instMtsn, attachmentGrp, minScore, maxScore, weight, passFailRequired);
    }
}
