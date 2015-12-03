/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.NonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqaweb.service.NonconformanceService;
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
public class NonconformanceController {
    @Autowired
    private NonconformanceService nonconformanceService;
    
    @RequestMapping(value = "/Nonconformances", method = RequestMethod.PUT)
    public @ResponseBody List<NonconformanceResponseDTO> getNonconformances(@RequestBody PortalRequestDTO req) throws Exception{
        return nonconformanceService.getNonconformances(req);
    }
    
}
