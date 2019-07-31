// LINT_TAG D5A631C06992B91094EFE91323326E95651EFA11EA81EA4961F1743A8A3314A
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
