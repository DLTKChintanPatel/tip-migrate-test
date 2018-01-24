/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.FactoryCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.FactoryCodeListResponseDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO;
import com.tiptech.tipqaservices.dto.LocationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.LocationCodeResponseListDTO;
import com.tiptech.tipqaservices.service.FactoryService;
import com.tiptech.tipqaservices.service.FracasIdentifierService;
import com.tiptech.tipqaservices.service.LocationService;
import static com.tiptech.tipqaweb.controller.AuditController.logger;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author Dhaivat
 */

@RestController(value = "CommonServerCallsController")
public class CommonServerCallsController {
    final static Logger logger = LogManager.getLogger(AuditController.class);
 
    @Autowired
    private LocationService locationCodeService;
    
    @Autowired
    private FactoryService factoryService;
    
    @Autowired
    private FracasIdentifierService fracasIdentifierService;
    

    public CommonServerCallsController() {
    }
    

}
