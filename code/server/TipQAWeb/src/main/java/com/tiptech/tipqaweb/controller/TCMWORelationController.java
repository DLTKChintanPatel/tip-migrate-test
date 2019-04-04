package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.dao.TCMWORelationDAO;
import jdk.nashorn.internal.objects.annotations.Getter;
import jdk.nashorn.internal.objects.annotations.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

//@Getter
//@Setter
//public class ChildRequestDTO {
//    @JsonProperty
//    private String childWorkOrder;
//}

@Controller
@ResponseBody
@RequestMapping(value = "tcm/proc/woRelation")
public class TCMWORelationController {
    private final TCMWORelationDAO dao;

    @Autowired
    TCMWORelationController(TCMWORelationDAO dao) {
        this.dao = dao;
    }
//
//    @PutMapping(path = "getChildWorkOrder")
//    public ResponseEntity getChildWorkOrder(@RequestBody BaseRequestDTO request) {
//        service.getRelations
//    }
}
