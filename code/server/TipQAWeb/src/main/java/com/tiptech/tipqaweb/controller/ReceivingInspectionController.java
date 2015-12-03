package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqaweb.dto.ReceivingInspectionRequestDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionDTO;
import com.tiptech.tipqaweb.service.ReceivingInspectionService;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.stereotype.Controller;

@Controller
public class ReceivingInspectionController {
    
    @Autowired
    private ReceivingInspectionService receivingInspectionService;

    public ReceivingInspectionController() {
    }

    @RequestMapping(value = "/receivingInspection", method = RequestMethod.PUT)
    public @ResponseBody List<ReceivingInspectionDTO> receivingInspection(@RequestBody PortalRequestDTO req) {
        List<ReceivingInspectionDTO> resp = new ArrayList();
        try {
            resp = receivingInspectionService.getReceivingInspectionRecords(req);
        } catch (Exception e) {
            // TODO: ADD logging here.
            // TODO: return error message to user.
        }
        return resp;
    }
}
