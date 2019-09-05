// LINT_TAG 6636885422909092D66C624AA17B41256D7EF8CA197AB97610DF971A1A19AC2D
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
@Service(value = "InterfaceQaToOracleService")
@Scope("singleton")
public class InterfaceQaToOracleService extends InterfaceOracleService {
    
    final static Logger logger = LogManager.getLogger(InterfaceQaToOracleService.class);

}
