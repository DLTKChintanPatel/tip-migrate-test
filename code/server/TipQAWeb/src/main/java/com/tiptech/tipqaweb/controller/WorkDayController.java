// LINT_TAG 5D2D1FC8335A9DA702EB1E1D1EA0A1FA9DA00BE079EAC6C4378CDB3E140664BC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DateRequestDTO;
import com.tiptech.tipqaservices.dto.DateResponseDTO;
import com.tiptech.tipqaservices.util.NextDateInRange;
import com.tiptech.tipqaweb.aspect.Loggable;
import java.util.Date;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "WorkDayController")
public class WorkDayController {

    final static Logger logger = LogManager.getLogger(WorkDayController.class);

    @Autowired
    NextDateInRange nextDateInRange;

    @Autowired
    private DateUtils dateUtils;
    
    @Loggable
    @RequestMapping(value = "/getNextDateInRange", method = RequestMethod.PUT)
    public DateResponseDTO getNextDateInRange(@RequestBody DateRequestDTO request) {
        DateResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = new DateResponseDTO();
                Date nextDate = nextDateInRange.getNextDateInRange(request.getIndexDate(), request.getOffset(), request.getBusinessUnit());
                if (request.getIndexDate().compareTo(nextDate) == 0) {
                    nextDate = dateUtils.addDay(request.getIndexDate(), request.getOffset());
                }
                response.setNextDateInRange(nextDate);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
