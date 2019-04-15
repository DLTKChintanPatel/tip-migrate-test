package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.Loggable;
import com.tiptech.tipqadatamodel.dto.MaterialInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.WOMaterialInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqaservices.service.TCMInventoryMasterService;
import com.tiptech.tipqaservices.service.TCMWORelationsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@ResponseBody
@RequestMapping(value = "label")
@Loggable
public class LabelController {
    private final TCMWORelationsService woRelationService;
    private final TCMInventoryMasterService inventoryService;

    @Autowired
    public LabelController(
            TCMWORelationsService woRelationService,
            TCMInventoryMasterService inventoryService
    ) {
        this.woRelationService = woRelationService;
        this.inventoryService = inventoryService;
    }

    @PutMapping(path = "getWOMaterialInfo")
    public ResponseEntity getWOMaterialInformation(@RequestBody WOMaterialInfoRequestDTO request) {
        try {
            return ResponseEntity.status(200).body(new ResponseDTO<>(woRelationService.getMaterialInfo(
                    request.getParentWorkOrder(),
                    "A".equals(request.getrStatus())
            )));
        } catch (Exception e) {
            return ResponseEntity.status(200).body(new ResponseDTO<>(e));
        }
    }

    @PutMapping(path = "getMaterialInfo")
    public ResponseEntity getMaterialInformation(@RequestBody MaterialInfoRequestDTO request) {
        try {
            return ResponseEntity.status(200).body(new ResponseDTO<>(inventoryService.getMaterialInfo(
                    request.getTransactionId(),
                    "A".equals(request.getrStatus())
            )));
        } catch (Exception e) {
            return ResponseEntity.status(200).body(new ResponseDTO<>(e));
        }
    }
}
