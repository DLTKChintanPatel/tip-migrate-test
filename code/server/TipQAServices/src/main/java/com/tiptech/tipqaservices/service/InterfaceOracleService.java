// LINT_TAG ADE00F443F4C78DBEC53404AC69A2F69547E2A8736C5305D18F4377CD8CAD11F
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
