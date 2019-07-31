// LINT_TAG 85C34B9F2A23380FFC0CAC62CFCFC14848BA79581BDFB2D02689B75253C21B4C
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
