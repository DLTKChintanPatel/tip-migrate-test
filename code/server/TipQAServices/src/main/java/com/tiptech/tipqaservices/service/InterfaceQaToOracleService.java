// LINT_TAG 650DCE0025770F8BC5A38B2D9D84433EBC0A0DB6E1A3426FF53E7EDA86FFCB84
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
