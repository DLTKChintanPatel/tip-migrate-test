// LINT_TAG DCA0D17A550244191A8109D05B9689A2C15A2549EF7CB87C4BFD0563DAEFFC21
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
public class InterfaceDeltekService extends BaseBackgroundService {

    final static Logger logger = LogManager.getLogger(InterfaceDeltekService.class);
    
}
