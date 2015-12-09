//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.InspectionListingRequestDTO;
import com.tiptech.tipqaweb.dto.InspectionMemoRequestDTO;
import com.tiptech.tipqaweb.dto.InspectionResponseDTO;
import com.tiptech.tipqaweb.dto.MemoResponseDTO;
import com.tiptech.tipqaweb.service.InspectionService;
import org.apache.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class IPInspectionController {

    final static Logger logger = Logger.getLogger(IPInspectionController.class);
    
    @Autowired
    InspectionService inspectionService;

    @RequestMapping(value = "/IPInspection", method = RequestMethod.PUT)
    public InspectionResponseDTO ipInspection(@RequestBody InspectionListingRequestDTO req){
        try {
            InspectionResponseDTO inspectionResponseDTO = inspectionService.getInspectionDTO(req);
            return inspectionResponseDTO;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            InspectionResponseDTO response = new InspectionResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

    @RequestMapping(value = "/IPInspection/memotext", method = RequestMethod.PUT)
    public MemoResponseDTO ipInspectionMemoText(@RequestBody InspectionMemoRequestDTO req){
        try {
            MemoResponseDTO memoResponseDTO = inspectionService.getMemoText(req);
            return memoResponseDTO;
        } catch (Exception e) {
            logger.error(e.getMessage());
            MemoResponseDTO response = new MemoResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }

}
