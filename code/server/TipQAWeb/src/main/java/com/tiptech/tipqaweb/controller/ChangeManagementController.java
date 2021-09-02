// LINT_TAG FDB58F6C9EF2F7E4C669D1B803198BAA65301035AD9D8A8D9E7C5183CCF8511A
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.service.ChangeManagementService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.ServletContext;

@RestController(value = "ChangeManagementController")
public class ChangeManagementController {

    final static Logger logger = LogManager.getLogger(ChangeManagementController.class);

    @Autowired
    private ChangeManagementService changeManagementService;

    @Autowired
    ServletContext context;


 }
