package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.ReceivingCorrectiveActionRequestDTO;
import com.tiptech.tipqaweb.dto.ReceivingCorrectiveActionResponseDTO;
import com.tiptech.tipqaweb.service.ReceivingCorrectiveActionService;
import java.util.ArrayList;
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
    public @ResponseBody List<ReceivingCorrectiveActionResponseDTO> receivingCorrectiveAction(@RequestBody ReceivingCorrectiveActionRequestDTO req) {
        List<ReceivingCorrectiveActionResponseDTO> resp = new ArrayList();
        try {
            resp = receivingCorrectiveActionService.getReceivingCorrectiveActionRecords(req);
        } catch (Exception e) {
            // TODO: ADD logging here.
            // TODO: return error message to user.
        }
        return resp;
    }
}
