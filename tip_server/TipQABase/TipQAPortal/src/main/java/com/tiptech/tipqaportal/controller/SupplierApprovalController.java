/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaportal.controller;

import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierApprovalResponseDTO;
import com.tiptech.tipqaservices.service.SupplierApprovalService;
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
public class SupplierApprovalController {
    
    final static Logger logger = LogManager.getLogger(SupplierApprovalController.class);
    
    @Autowired
    private SupplierApprovalService supplierApprovalService;
    
    @RequestMapping(value = "/SupplierApprovalHistory", method = RequestMethod.PUT)
    public @ResponseBody List<SupplierApprovalResponseDTO> getSupplierApprovals(@RequestBody PortalRequestDTO req){
        try {
            return supplierApprovalService.getSupplierApprovalHistory(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<SupplierApprovalResponseDTO> response = new ArrayList();
            response.add(new SupplierApprovalResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
