// LINT_TAG 27188811D3377944ACF73A559DD92982FAF2C788D9D7434EA03853D402615185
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
