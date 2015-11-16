package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.CorrectiveActionDTO;
import com.tiptech.tipqaweb.dto.ReceivingCorrectiveActionRequestDTO;
import com.tiptech.tipqaweb.service.ReceivingCorrectiveActionService;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.stereotype.Controller;

@Controller
public class ReceivingCorrectiveActionController {

    @Autowired
    private ReceivingCorrectiveActionService receivingCorrectiveActionService;

    public ReceivingCorrectiveActionController() {
    }

    @RequestMapping(value = "/receivingCorrectiveAction", method = RequestMethod.PUT)
    public @ResponseBody List<CorrectiveActionDTO> receivingCorrectiveAction(@RequestBody ReceivingCorrectiveActionRequestDTO req) {
        List<CorrectiveActionDTO> resp = receivingCorrectiveActionService.getReceivingCorrectiveActionRecords(req);
        return resp;
    }
}
