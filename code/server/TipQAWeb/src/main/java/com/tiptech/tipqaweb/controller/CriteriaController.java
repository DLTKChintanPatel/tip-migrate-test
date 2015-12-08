//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.service.CriteriaService;
import org.apache.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CriteriaController {
    
    final static Logger logger = Logger.getLogger(CriteriaController.class);
    
    @Autowired
    private CriteriaService criteriaService;
}
