// LINT_TAG 2CF725E785DDB9837BA200E6B61AF66DBA0A070563349491100C4393EEE259BD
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
