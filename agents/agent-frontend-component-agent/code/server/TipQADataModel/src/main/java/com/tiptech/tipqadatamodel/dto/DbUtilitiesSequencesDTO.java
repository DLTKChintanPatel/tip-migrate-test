// LINT_TAG 2E9F138A293A310F9F7ADB77BCE62BA8A930EFC627D645C7FB28842C0EFEB2E9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mwi
 */
public class DbUtilitiesSequencesDTO {
    private String sequenceName;
    private Long minValue;
    private Long incrementBy;
    private Long cacheSize;
        
    public DbUtilitiesSequencesDTO(Object[] element) {
        this.sequenceName = (String)element[0];
        if (element[1] != null) {
            this.minValue = ((Number)element[1]).longValue();
        }
        if (element[2] != null) {
            this.incrementBy = ((Number)element[2]).longValue();
        }
        if (element[3] != null) {
            this.cacheSize = ((Number)element[3]).longValue();
        }
    }

    public String getSequenceName() {
        return sequenceName;
    }

    public void setSequenceName(String sequenceName) {
        this.sequenceName = sequenceName;
    }

    public Long getMinValue() {
        return minValue;
    }

    public void setMinValue(Long minValue) {
        this.minValue = minValue;
    }

    public Long getIncrementBy() {
        return incrementBy;
    }

    public void setIncrementBy(Long incrementBy) {
        this.incrementBy = incrementBy;
    }

    public Long getCacheSize() {
        return cacheSize;
    }

    public void setCacheSize(Long cacheSize) {
        this.cacheSize = cacheSize;
    }
    
    @Override
    public String toString() {
        return sequenceName + "|" + minValue + "|" + incrementBy + "|" + cacheSize;
    }
    
}
