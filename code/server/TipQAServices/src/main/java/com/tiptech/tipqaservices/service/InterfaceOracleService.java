// LINT_TAG 1947CD164DFB98CFE90131F1FEA16B7174D836958A9F61072A1262CC1BA7E5C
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
