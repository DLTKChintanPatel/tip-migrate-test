// LINT_TAG B9824D29ED89E71EB4B1F88BE38B2D27C794792D3796DFD5F1E1CA05E6B7D2B0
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
@Service(value = "InterfaceDeltekService")
@Scope("singleton")
public class InterfaceDeltekService extends InterfaceERPService {

    final static Logger logger = LogManager.getLogger(InterfaceDeltekService.class);
    
}
