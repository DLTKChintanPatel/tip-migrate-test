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

//Supplier Performance: Final Rating Result
public class SpRatingResult {
    
    final static Logger logger = LogManager.getLogger(SpRatingResult.class);
    
    private BaseVendorRate baseVendorRate;
    private SrVendorRateActivity srVendorRateActivity;
    private SrVendorRateQm srVendorRateQm;
    
    private SpRIDelivery riDelivery;
    private SpRIQuality riQuality;
    private SpPoDelivery poDelivery;
    private SpCaRate caRate;
    private SpNcRate ncRate;
    private SpQualitative qualitativeRate;

    public SpRatingResult() {
        this.baseVendorRate = new BaseVendorRate();
        this.srVendorRateActivity = new SrVendorRateActivity();
        this.srVendorRateQm = new SrVendorRateQm();
        this.riDelivery = new SpRIDelivery();
        this.riQuality = new SpRIQuality();
        this.poDelivery = new SpPoDelivery();
        this.caRate = new SpCaRate();
        this.ncRate = new SpNcRate();
        this.qualitativeRate = new SpQualitative();
    }

    public BaseVendorRate getBaseVendorRate() {
        return baseVendorRate;
    }

    public void setBaseVendorRate(BaseVendorRate baseVendorRate) {
        this.baseVendorRate = baseVendorRate;
    }

    public SrVendorRateActivity getSrVendorRateActivity() {
        return srVendorRateActivity;
    }

    public void setSrVendorRateActivity(SrVendorRateActivity srVendorRateActivity) {
        this.srVendorRateActivity = srVendorRateActivity;
    }

    public SrVendorRateQm getSrVendorRateQm() {
        return srVendorRateQm;
    }

    public void setSrVendorRateQm(SrVendorRateQm srVendorRateQm) {
        this.srVendorRateQm = srVendorRateQm;
    }

    public SpRIDelivery getRiDelivery() {
        return riDelivery;
    }

    public void setRiDelivery(SpRIDelivery riDelivery) {
        this.riDelivery = riDelivery;
    }

    public SpRIQuality getRiQuality() {
        return riQuality;
    }

    public void setRiQuality(SpRIQuality riQuality) {
        this.riQuality = riQuality;
    }

    public SpPoDelivery getPoDelivery() {
        return poDelivery;
    }

    public void setPoDelivery(SpPoDelivery poDelivery) {
        this.poDelivery = poDelivery;
    }

    public SpCaRate getCaRate() {
        return caRate;
    }

    public void setCaRate(SpCaRate caRate) {
        this.caRate = caRate;
    }
    
    public SpNcRate getNcRate(){
        return ncRate;
    }
    
    public void setNcRate(SpNcRate ncRate) {
        this.ncRate = ncRate;
    }

    public SpQualitative getQualitativeRate() {
        return qualitativeRate;
    }

    public void setQualitativeRate(SpQualitative qualitativeRate) {
        this.qualitativeRate = qualitativeRate;
    }

}
