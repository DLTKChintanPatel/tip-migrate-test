/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.MRURequestDTO;
import com.tiptech.tipqadatamodel.dto.MRUResponseDTO;
import com.tiptech.tipqadatamodel.dto.SetMRURequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.MRUService;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Dhaivat
 */

@RestController(value = "MRUController")
public class MRUController {
    
    final static Logger logger = LogManager.getLogger(MRUController.class);
    
    @Autowired
    private MRUService mruService;
    
    
    @RequestMapping(value = "/getMRUList", method = RequestMethod.PUT)
    public MRUResponseDTO getMRUList(@RequestBody MRURequestDTO req){
        //System.out.println(req);
        //MRUResponseDTO response = new MRUResponseDTO();
        MRUResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = mruService.getMRUList(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response = new MRUResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
     @RequestMapping(value = "/setMRUList", method = RequestMethod.PUT)
    public BaseDTO setMRUList(@RequestBody SetMRURequestDTO req){
        //System.out.println(req);
         BaseDTO response = null;
         try {
             if (req != null && req.validate()) {
                 boolean result = mruService.setMRUList(req);
                 if (result == false) {
                     response = new BaseDTO();
                     response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                     response.setMessage("The MRU Update was not successfull");
                 }
             }
         } catch (Exception e) {
             logger.error(e.getMessage(), e);
             response = new BaseDTO();
             response.setMessage(e.getMessage());
         }
         return response;
    }
}
