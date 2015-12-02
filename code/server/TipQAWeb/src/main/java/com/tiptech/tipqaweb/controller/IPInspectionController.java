//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaweb.dto.InspectionMemoTextRequestDTO;
import com.tiptech.tipqaweb.dto.InspectionResponseDTO;
import com.tiptech.tipqaweb.service.InspectionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class IPInspectionController {

    @Autowired
    InspectionService inspectionService;

    @RequestMapping(value = "/IPInspection", method = RequestMethod.PUT)
    public InspectionResponseDTO ipInspection(@RequestBody InspectionListingRequestDTO req) throws Exception{
        InspectionResponseDTO inspectionResponseDTO = inspectionService.getInspectionDTO(req);
        return inspectionResponseDTO;
    }
/*
    @RequestMapping(value = "/IPInspection/memotext", method = RequestMethod.PUT)
    public InspectionMemoTextResponseDTO ipInspectionMemoText(@RequestBody InspectionMemoTextRequestDTO req) throws Exception{
        InspectionMemoTextDTO inspectionMemoTextDTO = inspectionService.getMemoText(req);
        return inspectionMemoTextDTO;
    }
*/    
}
