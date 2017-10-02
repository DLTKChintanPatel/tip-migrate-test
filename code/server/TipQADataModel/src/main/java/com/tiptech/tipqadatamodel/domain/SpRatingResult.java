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
    private SpSettings spSettings;
    
    private SpRIDelivery riDelivery;
    private SpRIQuality riQuality;
    private SpPoDelivery poDelivery;
    private SpCaRate caRate;
    private SpNcRate ncRate;
    private SpQualitative qualitativeRate;
    private SpBlendRate blendRate;
    private SpBlendMonthMatrix blendMonth1Matrix;
    private SpBlendMonthMatrix blendMonth3Matrix;
    private SpBlendMonthMatrix blendMonth6Matrix;
    private SpBlendMonthMatrix blendMonth12Matrix;
    private SpBlendMonthSummary blendMonth1Summary;
    private SpBlendMonthSummary blendMonth3Summary;
    private SpBlendMonthSummary blendMonth6Summary;
    private SpBlendMonthSummary blendMonth12Summary;
    

    public SpRatingResult() {
        this.baseVendorRate = new BaseVendorRate();
        this.srVendorRateActivity = new SrVendorRateActivity();
        this.srVendorRateQm = new SrVendorRateQm();
        this.spSettings = new SpSettings();
        this.riDelivery = new SpRIDelivery();
        this.riQuality = new SpRIQuality();
        this.poDelivery = new SpPoDelivery();
        this.caRate = new SpCaRate();
        this.ncRate = new SpNcRate();
        this.qualitativeRate = new SpQualitative();
        this.blendRate = new SpBlendRate();
        this.blendMonth1Matrix = new SpBlendMonthMatrix();
        this.blendMonth3Matrix = new SpBlendMonthMatrix();
        this.blendMonth6Matrix = new SpBlendMonthMatrix();
        this.blendMonth12Matrix = new SpBlendMonthMatrix();
        this.blendMonth1Summary = new SpBlendMonthSummary();
        this.blendMonth3Summary = new SpBlendMonthSummary();
        this.blendMonth6Summary = new SpBlendMonthSummary();
        this.blendMonth12Summary = new SpBlendMonthSummary();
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

    public SpSettings getSpSettings() {
        return spSettings;
    }

    public void setSpSettings(SpSettings spSettings) {
        this.spSettings = spSettings;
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

    public SpBlendRate getBlendRate() {
        return blendRate;
    }

    public void setBlendRate(SpBlendRate blendRate) {
        this.blendRate = blendRate;
    }

    public SpBlendMonthMatrix getBlendMonth1Matrix() {
        return blendMonth1Matrix;
    }

    public void setBlendMonth1Matrix(SpBlendMonthMatrix blendMonth1Matrix) {
        this.blendMonth1Matrix = blendMonth1Matrix;
    }

    public SpBlendMonthMatrix getBlendMonth3Matrix() {
        return blendMonth3Matrix;
    }

    public void setBlendMonth3Matrix(SpBlendMonthMatrix blendMonth3Matrix) {
        this.blendMonth3Matrix = blendMonth3Matrix;
    }

    public SpBlendMonthMatrix getBlendMonth6Matrix() {
        return blendMonth6Matrix;
    }

    public void setBlendMonth6Matrix(SpBlendMonthMatrix blendMonth6Matrix) {
        this.blendMonth6Matrix = blendMonth6Matrix;
    }

    public SpBlendMonthMatrix getBlendMonth12Matrix() {
        return blendMonth12Matrix;
    }

    public void setBlendMonth12Matrix(SpBlendMonthMatrix blendMonth12Matrix) {
        this.blendMonth12Matrix = blendMonth12Matrix;
    }

    public SpBlendMonthSummary getBlendMonth1Summary() {
        return blendMonth1Summary;
    }

    public void setBlendMonth1Summary(SpBlendMonthSummary blendMonth1Summary) {
        this.blendMonth1Summary = blendMonth1Summary;
    }

    public SpBlendMonthSummary getBlendMonth3Summary() {
        return blendMonth3Summary;
    }

    public void setBlendMonth3Summary(SpBlendMonthSummary blendMonth3Summary) {
        this.blendMonth3Summary = blendMonth3Summary;
    }

    public SpBlendMonthSummary getBlendMonth6Summary() {
        return blendMonth6Summary;
    }

    public void setBlendMonth6Summary(SpBlendMonthSummary blendMonth6Summary) {
        this.blendMonth6Summary = blendMonth6Summary;
    }

    public SpBlendMonthSummary getBlendMonth12Summary() {
        return blendMonth12Summary;
    }

    public void setBlendMonth12Summary(SpBlendMonthSummary blendMonth12Summary) {
        this.blendMonth12Summary = blendMonth12Summary;
    }


}
