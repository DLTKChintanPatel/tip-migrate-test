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
    private SrVendorRateExtn srVendorRateExtn;

    private SpRIDelivery riDelivery;
    private SpRIQuality riQuality;

    //private SpNCRate ncRate;
    // and so on...

    public SpRatingResult() {
        this.baseVendorRate = new BaseVendorRate();
        this.srVendorRateActivity = new SrVendorRateActivity();
        this.srVendorRateExtn = new SrVendorRateExtn();
        this.riDelivery = new SpRIDelivery();
        this.riQuality = new SpRIQuality();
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

    public SrVendorRateExtn getSrVendorRateExtn() {
        return srVendorRateExtn;
    }

    public void setSrVendorRateExtn(SrVendorRateExtn srVendorRateExtn) {
        this.srVendorRateExtn = srVendorRateExtn;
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
    
}
