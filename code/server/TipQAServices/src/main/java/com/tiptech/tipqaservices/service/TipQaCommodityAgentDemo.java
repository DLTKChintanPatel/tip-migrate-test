// LINT_TAG EEC77A5D06AB9670B38085DAE81B202B61D31B31BC7438A84A0C00B5ECC676C5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqaservices.interfaces.TipQaCommodity;
import javax.jws.WebService;

/**
 *
 * @author mob
 */
@WebService(endpointInterface = "com.tiptech.tipqaservices.interfaces.TipQaCommodity")
public class TipQaCommodityAgentDemo implements TipQaCommodity {

    @Override
    public Boolean processCommodity(StgCommCode commodity) throws Exception {
        System.out.println(commodity.toString());
        
        return true;
    }
}
