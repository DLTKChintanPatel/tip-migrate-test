// LINT_TAG 66A2A819585893AD32C97B482FA6CBC3975DC344EFE6614A64E5AA1D3D82493A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author mob
 */
@Service(value = "InterfaceOracleService")
@Scope("singleton")
public class InterfaceOracleService extends InterfaceERPService {

    final static Logger logger = LogManager.getLogger(InterfaceOracleService.class);
    
}
