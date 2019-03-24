package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.IterableResponseDTO;
import com.tiptech.tipqaservices.service.BusinessUnitService;
import com.tiptech.tipqaservices.service.TCMCodeMaintenanceService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@ResponseBody
@RequestMapping(path = "tcm/cm")
public class TCMController {
    private final static Logger l = LogManager.getLogger(TCMController.class);
    private final TCMCodeMaintenanceService s;
    private final BusinessUnitService b;

    @Autowired
    public TCMController(TCMCodeMaintenanceService s, BusinessUnitService b) {
        this.s = s;
        this.b = b;
    }

    @PutMapping(path = "getAllocationStatus")
    public IterableResponseDTO getAllocStatus(@RequestBody BaseRequestDTO r) {
        try {
            if (r != null && r.validate()) {
                String u = r.getBusinessUnit();
                return s.getAllocationStatus(b.getBusinessUnitList(u));
            }
        } catch (Exception e) {
            l.error(e.getMessage(), e);
            return new IterableResponseDTO<>(e);
        }

        return null;
    }
}
