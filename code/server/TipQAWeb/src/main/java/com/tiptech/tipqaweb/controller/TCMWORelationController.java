// LINT_TAG F29F1C9BB31DBC22000EC1F5B60A0BABAA06B77EFF066F15EB8F09DFB1A33ACD
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.Loggable;
// import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.dto.TCMWOChildRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationChildDTO;
import com.tiptech.tipqadatamodel.dto.TCMWORelationsRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMWOValidateRequestDTO;
import com.tiptech.tipqadatamodel.dto.TCMWOPatchRequestDTO;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqaservices.error.ResourceNotFound;
import com.tiptech.tipqaservices.service.TCMWORelationsService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.List;
import java.util.Objects;


@Controller
@ResponseBody
@Loggable
@RequestMapping(value = "tcm/proc/woRelation")
public class TCMWORelationController {
    private final TCMWORelationsService service;
    private final Logger logger;

    @Autowired
    TCMWORelationController(TCMWORelationsService service) {
        this.service = service;
        this.logger = LoggerFactory.getLogger(TCMWORelationController.class);
    }

    @PutMapping(path = "getChildWorkOrder")
    public ResponseEntity getChildWorkOrder(@RequestBody TCMWOChildRequestDTO request) {
        try {
            final TCMWORelationChildDTO response = service.getByChild(request.getChildIdentifier());

            if (Objects.isNull(response)) {
                return ResponseEntity.status(404).body(null);
            }
            return ResponseEntity.status(200).body(new ResponseDTO<>(response));
        } catch (ResourceNotFound e) {
            logger.error(e.getMessage());
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        }
    }

    @PutMapping(path = "getRelationsList")
    public ResponseEntity getRelationsList(@RequestBody TCMWORelationsRequestDTO request) {
        try {
            return ResponseEntity.status(200).body(
                    new ResponseDTO<>(
                            service.getRelationsList(
                                    request.getParentIdentifier(),
                                    "A".equals(request.getrStatus()
                                    )
                            )
                    )
            );
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        }
    }

    @PutMapping("validateRelation")
    public ResponseEntity validateRelation(@RequestBody TCMWOValidateRequestDTO request) {
        try {
            return ResponseEntity.status(200).body(
                    new ResponseDTO<>(
                            service.validate(
                                    request.getParent(),
                                    request.getChild(),
                                    "A".equals(request.getrStatus())
                            )
                    )
            );
        } catch (Error e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        }
    }

    @PutMapping("patchRelations")
    public ResponseEntity patchRelations(@RequestBody List<TCMWOPatchRequestDTO> request) {
        try {
            service.patchRelations(request);
            return ResponseEntity.status(200).body(new ResponseDTO<>());
        } catch (Error e) {
            logger.error(e.getMessage(), e);
            return ResponseEntity.status(200)
                    .body(new ResponseDTO(e));
        }
    }
}