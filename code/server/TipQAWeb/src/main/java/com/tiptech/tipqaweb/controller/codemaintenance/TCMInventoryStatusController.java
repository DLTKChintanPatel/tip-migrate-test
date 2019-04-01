package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.aspect.Loggable;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryStatusDTO;
import com.tiptech.tipqaservices.error.UnsupportedBusinessUnitError;
import com.tiptech.tipqaservices.service.TCMCodeMaintenanceService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.HashMap;
import java.util.Map;

@Loggable
@Controller
@ResponseBody
@RequestMapping(path = "tcm/cm/inventory")
@SuppressWarnings("Duplicates")
public class TCMInventoryStatusController {
    private final static Logger logger = LogManager.getLogger(TCMInventoryStatusController.class);
    private final TCMCodeMaintenanceService service;

    @Autowired
    public TCMInventoryStatusController(TCMCodeMaintenanceService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity getInventoryStatus(
            @RequestParam boolean active) {
        try {
            return ResponseEntity.status(200)
                    .body(service.getInventoryStatus(active));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(500)
                    .body(new ResponseDTO<>(e));
        }
    }

    @PostMapping
    public ResponseEntity create(@Valid @RequestBody TCMInventoryStatusDTO dto) {
        try {
            return ResponseEntity.status(201).body(service.create(dto));
        } catch (UnsupportedBusinessUnitError e) {
            logger.error(e.getMessage());
            return ResponseEntity.status(403)
                    .body(new ResponseDTO(e));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(500)
                    .body(new ResponseDTO(e));
        }
    }

    @PatchMapping(path = "{id}")
    public ResponseEntity update(
            @PathVariable Long id,
            @Valid @RequestBody TCMInventoryStatusDTO dto) {
        dto.setId(id);
        try {
            return ResponseEntity.status(200).body(service.patch(dto));
        } catch (UnsupportedBusinessUnitError e) {
            logger.error(e.getMessage());
            return ResponseEntity.status(403)
                    .body(new ResponseDTO(e));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(500)
                    .body(new ResponseDTO(e));
        }
    }

    @PutMapping(path = "{id}/activate")
    public ResponseEntity activate(@PathVariable Long id) {
        try {
            return ResponseEntity.status(200)
                    .body(service.setInventoryActive(id, true));
        } catch (UnsupportedBusinessUnitError e) {
            logger.error(e.getMessage());
            return ResponseEntity.status(403)
                    .body(new ResponseDTO(e));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(500)
                    .body(new ResponseDTO(e));
        }
    }

    @PutMapping(path = "{id}/deactivate")
    public ResponseEntity deactivate(@PathVariable Long id) {
        try {
            return ResponseEntity.status(200)
                    .body(service.setInventoryActive(id, false));
        } catch (UnsupportedBusinessUnitError e) {
            logger.error(e.getMessage());
            return ResponseEntity.status(403)
                    .body(new ResponseDTO(e));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(500)
                    .body(new ResponseDTO(e));
        }
    }

    @ResponseStatus(HttpStatus.BAD_REQUEST)
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public Map<String, String> handleValidationExceptions(MethodArgumentNotValidException e) {
        Map<String, String> errors = new HashMap<>();
        e.getBindingResult().getAllErrors().forEach((e1) -> {
            String fieldName = ((FieldError) e1).getField();
            String errorMessage = e1.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });
        return errors;
    }
}
