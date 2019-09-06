// LINT_TAG FF8845A72CAF8DF406DBCBC85E27FFEEB8F6A846F396E2AA5F85EF75319B8C88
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
