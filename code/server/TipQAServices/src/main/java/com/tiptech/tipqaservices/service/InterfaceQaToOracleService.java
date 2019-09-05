// LINT_TAG FF35922DBAB4FD9694BF1D5F166DFCD7318A930CE125ED05B9A511C380A5D24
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
