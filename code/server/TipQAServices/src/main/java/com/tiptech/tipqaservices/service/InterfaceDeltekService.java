// LINT_TAG AB31408A27BF2A7BF01AEBD2736A6118FA3245F9573851B5914ED37C909DBC74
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
@Service(value = "InterfaceDeltekService")
@Scope("singleton")
public class InterfaceDeltekService extends InterfaceERPService {

    final static Logger logger = LogManager.getLogger(InterfaceDeltekService.class);
    
}
