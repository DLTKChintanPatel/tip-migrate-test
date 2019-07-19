// LINT_TAG 94328930997E8B09FF158EFD7FCCD4FD0CF83C271CD5084649B792B2B844A71B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.interfaces;

import com.tiptech.tipqadatamodel.domain.StgCommCode;
import javax.jws.WebMethod;
import javax.jws.WebService;
import javax.ws.rs.Consumes;
import javax.ws.rs.Produces;

/**
 *
 * @author mob
 */
@WebService
public interface TipQaCommodity {
    
    @Consumes("application/xml")
    @Produces("application/xml")
    @WebMethod Boolean processCommodity(StgCommCode commodity) throws Exception;    
   
}
