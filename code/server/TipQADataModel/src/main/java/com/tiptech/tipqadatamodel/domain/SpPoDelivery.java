/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dao.SpPoRate;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author mob
 */

//Supplier Performance: PoDelivery
public class SpPoDelivery extends SpPoRate {
    
    final static Logger logger = LogManager.getLogger(SpPoDelivery.class);
    
    private SpxDelivery deliveryPieces;

    public SpPoDelivery() {
        this.deliveryPieces = new SpxDelivery();
    }

    public SpxDelivery getDeliveryPieces() {
        return deliveryPieces;
    }

    public void setDeliveryPieces(SpxDelivery deliveryPieces) {
        this.deliveryPieces = deliveryPieces;
    }

    
}
