// LINT_TAG EBB45ABFCF28929DE7B06538E9AA345A6E8F110A19D377A6411DADEB49C43A7A
package com.tiptech.tipqaservices.service;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value="InterfaceSAPService")
@Scope("singleton")
public class InterfaceSAPService extends InterfaceERPService {
    final static Logger logger = LogManager.getLogger(InterfaceSAPService.class);
}
