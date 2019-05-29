// LINT_TAG 855B89506044380CA9C0EFCFC2A65006CAB081A211D81C690FCECEE9C224453B
package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.aspect.Loggable;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMInventoryStatusDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.error.ResourceNotFound;
import com.tiptech.tipqaservices.error.UnsupportedBusinessUnit;
import com.tiptech.tipqaservices.service.TCMCodeMaintenanceService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.exception.ConstraintViolationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.MethodArgumentNotValidException;
import javax.validation.Valid;
import java.util.ArrayList;
import java.util.List;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.ResponseStatus;

@Loggable
@Controller
@ResponseBody
@RequestMapping(path = "tcm/cm/inventoryStatus")
@SuppressWarnings("Duplicates")
public class TCMInventoryStatusController {
    private final static Logger logger = LogManager.getLogger(TCMInventoryStatusController.class);
    private final TCMCodeMaintenanceService service;

    @Autowired
    public TCMInventoryStatusController(TCMCodeMaintenanceService service) {
        this.service = service;
    }

    @PutMapping(path = "getStatusList")
    public ResponseEntity getInventoryStatus(
            @RequestBody BaseRequestDTO request) {
        try {
            return ResponseEntity.status(200)
                    .body(service.getInventoryStatus("A".equals(request.getrStatus())));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(200)
                    .body(new ResponseDTO<>(e));
        }
    }

    @PutMapping(path = "createInventoryStatus")
    public ResponseEntity create(@Valid @RequestBody TCMInventoryStatusDTO dto) {
        try {
            return ResponseEntity.status(201).body(service.create(dto));
        } catch (ResourceNotFound e) {
            logger.error(e.getMessage());
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        } catch (UnsupportedBusinessUnit e) {
            logger.error(e.getMessage());
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        } catch (ConstraintViolationException e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(new Exception(e.getCause().getMessage())));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        }
    }

    @PutMapping(path = "updateInventoryStatus/{id}")
    public ResponseEntity update(
            @PathVariable Long id,
            @Valid @RequestBody TCMInventoryStatusDTO dto) {
        dto.setId(id);
        try {
            return ResponseEntity.status(200).body(service.patch(dto));
        } catch (ResourceNotFound | UnsupportedBusinessUnit e) {
            logger.error(e.getMessage());
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        } catch (ConstraintViolationException e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(new Exception(e.getCause().getMessage())));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        }
    }

    @PutMapping(path = "activateStatus/{id}")
    public ResponseEntity activate(@PathVariable Long id) {
        try {
            return ResponseEntity.status(200)
                    .body(service.setInventoryActive(id, true));
        } catch (ResourceNotFound | UnsupportedBusinessUnit e) {
            logger.error(e.getMessage());
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        }
    }

    @PutMapping(path = "deactivateStatus/{id}")
    public ResponseEntity deactivate(@PathVariable Long id) {
        try {
            return ResponseEntity.status(200)
                    .body(service.setInventoryActive(id, false));
        } catch (UnsupportedBusinessUnit e) {
            logger.error(e.getMessage());
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        }
    }

    @ResponseStatus(HttpStatus.BAD_REQUEST)
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseDTO handleValidationExceptions(MethodArgumentNotValidException e) {
        List<String> errors = new ArrayList<>();
        e.getBindingResult().getAllErrors().forEach((e1) -> {
            String errorMessage = e1.getDefaultMessage();
            errors.add(errorMessage);
        });

        ResponseDTO dto = new ResponseDTO<List<String>>();

        dto.setMessage("Validation failed for one or more fields.");
        dto.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        dto.setData(errors);
        return dto;
    }
}
