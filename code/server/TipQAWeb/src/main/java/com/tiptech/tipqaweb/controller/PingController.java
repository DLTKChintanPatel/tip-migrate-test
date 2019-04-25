// LINT_TAG 3C204D79AAEB7F4AA22C25B49434AEAE26C1096C116BCBE17018FD6DAF757300
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

/**
 *
 * @author arifin
 */
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaweb.service.PushNotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "PingController")
public class PingController {

    @Autowired
    private PushNotificationService service;


    public PingController(
    ) {
       
    }

    @RequestMapping(value = "/myping", method = RequestMethod.GET)
    public BaseDTO ping() {
        this.service.publish("ping", "Test");
        return new BaseDTO();
    }
}
