// LINT_TAG C82857D8C1959136D05B5183100AEA30EACAB04AED2785089A097861178ED6A6
package com.tiptech.tipqaweb.controller.codemaintenance;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusDTO;
import com.tiptech.tipqadatamodel.dto.TCMAllocationStatusListResponseDTO;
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


@Controller
@ResponseBody
@RequestMapping(path = "tcm/cm/allocationStatus")
@SuppressWarnings("Duplicates")
public class TCMAllocationStatusController {
    private final static Logger logger = LogManager.getLogger(TCMAllocationStatusController.class);
    private final TCMCodeMaintenanceService service;

    @Autowired
    public TCMAllocationStatusController(TCMCodeMaintenanceService service) {
        this.service = service;
    }

    @PutMapping(path = "getStatusList")
    public TCMAllocationStatusListResponseDTO getAllocStatus(
            @RequestBody BaseRequestDTO request) {
        TCMAllocationStatusListResponseDTO response;
        try {
            response =  service.getAllocationStatus("A".equals(request.getrStatus()));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TCMAllocationStatusListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @PutMapping(path = "createAllocationStatus")
    public ResponseEntity create(@Valid @RequestBody TCMAllocationStatusDTO dto) {
        try {
            return ResponseEntity.status(201).body(service.create(dto));
        } catch (ResourceNotFound | UnsupportedBusinessUnit e) {
            logger.error(e.getMessage());
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        } catch (ConstraintViolationException e) {
            logger.error(e.getCause().getMessage(), e);
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(new Exception(e.getCause().getMessage())));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        }
    }

    @PutMapping(path = "updateAllocationStatus/{id}")
    public ResponseEntity update(
            @PathVariable Long id,
            @Valid @RequestBody TCMAllocationStatusDTO dto) {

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
                    .body(service.setAllocationActive(id, true));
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
                    .body(service.setAllocationActive(id, false));
        } catch (UnsupportedBusinessUnit e) {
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
    public ResponseDTO handleValidationExceptions(MethodArgumentNotValidException e) {
        List<String> errors = new ArrayList<>();
        e.getBindingResult().getAllErrors().forEach((e1) -> {
            String errorMessage = e1.getDefaultMessage();
            errors.add(errorMessage);
        });

        ResponseDTO dto = new ResponseDTO<List<String>>();

        dto.setMessage("VALIDATION_FAILED_FOR_ONE_OR_MORE_FIELDS");
        dto.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        dto.setData(errors);
        return dto;
    }
}
