package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.aspect.Loggable;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqaservices.error.UnsupportedBusinessUnitError;
import com.tiptech.tipqaservices.service.TCMCodeMaintenanceService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

@Controller
@ResponseBody
@RequestMapping(path = "tcm/cm")
@Loggable
public class TCMController {
    private final static Logger l = LogManager.getLogger(TCMController.class);
    private final TCMCodeMaintenanceService s;

    @Autowired
    public TCMController(TCMCodeMaintenanceService s) {
        this.s = s;
    }

    @GetMapping(path = "getAllocationStatus")
    public ResponseEntity<ResponseDTO> getAllocStatus(@RequestParam boolean active) {
        try {
            return ResponseEntity.ok().body(s.getAllocationStatus(active));
        } catch (Exception e) {
            l.error(e.getMessage(), e);
            return ResponseEntity.status(500).body(new ResponseDTO<>(e));
        }
    }

    @PutMapping(path = "{id}/activate")
    public ResponseEntity<ResponseDTO> activate(@PathVariable Long id) {
        try {
            return ResponseEntity.ok().body(s.setActive(id, true));
        } catch (UnsupportedBusinessUnitError e) {
            l.error(e.getMessage());
            return ResponseEntity.status(403).body(new ResponseDTO(e));
        } catch (Exception e) {
            l.error(e.getMessage(), e);
            return ResponseEntity.status(500).body(new ResponseDTO(e));
        }
    }

    @PutMapping(path = "{id}/deactivate")
    public ResponseEntity<ResponseDTO> deactivate(@PathVariable Long id) {
        try {
            return ResponseEntity.ok().body(s.setActive(id, false));
        } catch (UnsupportedBusinessUnitError e) {
            l.error(e.getMessage());
            return ResponseEntity.status(403).body(new ResponseDTO(e));
        } catch (Exception e) {
            l.error(e.getMessage(), e);
            return ResponseEntity.status(500).body(new ResponseDTO(e));
        }
    }
}
