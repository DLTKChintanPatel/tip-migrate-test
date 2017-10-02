/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author mwi
 */

//Supplier Performance: Qualitative Rating
public class SpQualitative {
    
    final static Logger logger = LogManager.getLogger(SpRIDelivery.class);
    
    private BigDecimal totalScore = BigDecimal.ZERO;
    
    public SpQualitative(){}

    public BigDecimal getTotalScore() {
        return totalScore;
    }

    public void setTotalScore(BigDecimal totalScore) {
        this.totalScore = totalScore;
    }
    
    
    
    

}
