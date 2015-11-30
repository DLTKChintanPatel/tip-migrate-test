/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.SupplierPortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartCertificationsResponseDTO;
import com.tiptech.tipqaweb.service.PartCertificationsService;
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
public class PartCertificationsController {
    @Autowired
    private PartCertificationsService partCertificationsService;
    
    @RequestMapping(value = "/SupplierPartCertifications", method = RequestMethod.PUT)
    public @ResponseBody List<PartCertificationsResponseDTO> getSupplierApprovals(@RequestBody SupplierPortalRequestDTO req) throws Exception{
        return partCertificationsService.getPartCertifications(req);
    }
}
