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
//public class SpRIDelivery extends SpRIRate  implements Cloneable {
public class SpRIDelivery extends SpRIRate {    
    final static Logger logger = LogManager.getLogger(SpRIDelivery.class);
    
    private SpDelivery deliveryPieces;
    private SpDelivery deliveryLots;

    public SpRIDelivery() {
        this.deliveryPieces = new SpDelivery();
        this.deliveryLots = new SpDelivery();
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

//    @Override
//    protected Object clone() throws CloneNotSupportedException {
//        SpRIDelivery clone =  (SpRIDelivery)super.clone(); //To change body of generated methods, choose Tools | Templates.
//        
//        return clone;
//    }   
}
