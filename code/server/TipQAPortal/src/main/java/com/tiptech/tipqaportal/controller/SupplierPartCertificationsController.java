/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaportal.controller;

import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartCertificationsResponseDTO;
import com.tiptech.tipqaservices.service.SupplierPartCertificationsService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author lgh
 */

@Controller
public class SupplierPartCertificationsController {
    
    final static Logger logger = LogManager.getLogger(SupplierPartCertificationsController.class);
    
    @Autowired
    private SupplierPartCertificationsService partCertificationsService;
    
    /**For read only portal*/
    @RequestMapping(value = "/SupplierPartCertifications", method = RequestMethod.PUT)
    public @ResponseBody List<SupplierPartCertificationsResponseDTO> getSupplierApprovals(@RequestBody PortalRequestDTO req){
        try {
            return partCertificationsService.getPartCertifications(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<SupplierPartCertificationsResponseDTO> response = new ArrayList();
            response.add(new SupplierPartCertificationsResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
