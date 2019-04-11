package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.Loggable;
import com.tiptech.tipqadatamodel.dto.MaterialInfoRequestDTO;
import com.tiptech.tipqaservices.service.TCMWORelationsService;
import org.springframework.beans.factory.annotation.Autowired;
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

    @Autowired
    public LabelController(TCMWORelationsService woRelationService) {
        this.woRelationService = woRelationService;
    }

    @PutMapping(path = "getMaterialInfo")
    public void getMaterialInformation(@RequestBody MaterialInfoRequestDTO request) {
        woRelationService.getMaterialInfo(
                request.getParentWorkOrder(),
                "A".equals(request.getrStatus())
        );
    }
}
