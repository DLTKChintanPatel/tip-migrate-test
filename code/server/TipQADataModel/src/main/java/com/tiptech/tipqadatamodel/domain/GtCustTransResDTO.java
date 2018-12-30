/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Date;
import java.util.List;

/**
 *
 * @author CSD5595
 */
public class GtCustTransResDTO extends BaseDTO{
   

private GtCustTrans gtCustTrans;


private GtMaster gtMaster;

    public GtCustTrans getGtCustTrans() {
        return gtCustTrans;
    }

    public void setGtCustTrans(GtCustTrans gtCustTrans) {
        this.gtCustTrans = gtCustTrans;
    }

    public GtMaster getGtMaster() {
        return gtMaster;
    }

    public void setGtMaster(GtMaster gtMaster) {
        this.gtMaster = gtMaster;
    }



  
    
}
