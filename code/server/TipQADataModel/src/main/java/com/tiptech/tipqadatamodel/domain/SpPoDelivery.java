// LINT_TAG 1E3274AD499C846C86C36F137271BBFBAB7773DB63BCE91BF7075470DD1FD835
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

//Supplier Performance: PoDelivery
public class SpPoDelivery extends SpPoRate implements Cloneable{
    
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

    @Override
    public SpPoDelivery clone() throws CloneNotSupportedException {
        SpPoDelivery clonedObj = (SpPoDelivery) super.clone();
        clonedObj.deliveryPieces = this.deliveryPieces.clone();
        return clonedObj; 
    }
    
}
