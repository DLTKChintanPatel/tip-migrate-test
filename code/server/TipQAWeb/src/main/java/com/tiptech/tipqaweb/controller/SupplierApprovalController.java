/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.SupplierApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierApprovalResponseDTO;
import com.tiptech.tipqaweb.service.SupplierApprovalService;
import java.util.List;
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
    @Autowired
    private SupplierApprovalService supplierApprovalService;
    
    @RequestMapping(value = "/SupplierApprovalHistory", method = RequestMethod.PUT)
    public @ResponseBody List<SupplierApprovalResponseDTO> getSupplierApprovals(@RequestBody SupplierApprovalRequestDTO req) throws Exception{
        return supplierApprovalService.getSupplierApprovalHistory(req);
    }
}
