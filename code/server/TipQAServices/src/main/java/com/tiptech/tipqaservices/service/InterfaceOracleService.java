// LINT_TAG 8173B7DE29A63E180CF36A875E0B3B5FED03E31C63C3ACEE7DAA7D1FE6FDDC96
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
public class InterfaceOracleService extends BaseBackgroundService {

    final static Logger logger = LogManager.getLogger(InterfaceOracleService.class);
    
}
