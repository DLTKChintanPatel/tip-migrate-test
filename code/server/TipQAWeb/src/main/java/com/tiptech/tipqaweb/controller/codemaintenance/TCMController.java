package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusDTO;
import com.tiptech.tipqaservices.service.TCMCodeMaintenanceService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.List;

@Controller
@ResponseBody
public class TCMController {
    final static Logger logger = LogManager.getLogger(TCMController.class);

    private final TCMCodeMaintenanceService codeMaintenanceService;

    @Autowired
    public TCMController(TCMCodeMaintenanceService codeMaintenanceService) {
        this.codeMaintenanceService = codeMaintenanceService;
    }

    @RequestMapping(path = "/tcm/cm/getAllocationStatus/{unit}", method = RequestMethod.GET)
    public List<TCMAllocationStatusDTO> getAllocStatus(@PathVariable(value = "unit") String businessUnit) {
        return codeMaintenanceService.getAllocationStatus(businessUnit);
    }
}
