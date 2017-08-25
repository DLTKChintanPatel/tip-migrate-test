/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author mob
 */

//Supplier Performance: RIQuality
public class SpRIQuality extends SpRIRate {
    
    final static Logger logger = LogManager.getLogger(SpRIQuality.class);
    
    private SpQuality qualityPieces;
    private SpQuality qualityLots;

    public SpRIQuality() {
        this.qualityPieces = new SpQuality();
        this.qualityLots = new SpQuality();
    }

    public SpRIQuality(SpQuality qualityPieces, SpQuality qualityLots) {
        this.qualityPieces = qualityPieces;
        this.qualityLots = qualityLots;
    }

    public SpQuality getQualityPieces() {
        return qualityPieces;
    }

    public void setQualityPieces(SpQuality qualityPieces) {
        this.qualityPieces = qualityPieces;
    }

    public SpQuality getQualityLots() {
        return qualityLots;
    }

    public void setQualityLots(SpQuality qualityLots) {
        this.qualityLots = qualityLots;
    }

}
