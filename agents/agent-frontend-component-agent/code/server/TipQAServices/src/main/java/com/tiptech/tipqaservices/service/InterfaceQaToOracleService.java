// LINT_TAG 514E138D92FE6BA13DCF09036BD71364223E5895ED12F2A58435D33C0541CE41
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
