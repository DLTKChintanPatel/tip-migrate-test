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

//Supplier Performance: RIDelivery
public class SpRIDelivery extends SpRIRate {
    
    final static Logger logger = LogManager.getLogger(SpRIDelivery.class);
    
    private SpDelivery deliveryPieces;
    private SpDelivery deliveryLots;
    private String activity = "N"; 

    public SpRIDelivery() {
        this.deliveryPieces = new SpDelivery();
        this.deliveryLots = new SpDelivery();
    }

    public SpRIDelivery(SpDelivery deliveryPieces, SpDelivery deliveryLots, String activity) {
        this.deliveryPieces = deliveryPieces;
        this.deliveryLots = deliveryLots;
        this.activity = activity;
    }

    public SpDelivery getDeliveryPieces() {
        return deliveryPieces;
    }

    public void setDeliveryPieces(SpDelivery deliveryPieces) {
        this.deliveryPieces = deliveryPieces;
    }

    public SpDelivery getDeliveryLots() {
        return deliveryLots;
    }

    public void setDeliveryLots(SpDelivery deliveryLots) {
        this.deliveryLots = deliveryLots;
    }

    public String getActivity() {
        return activity;
    }

    public void setActivity(String activity) {
        this.activity = activity;
    }
    
}
