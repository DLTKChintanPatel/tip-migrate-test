// LINT_TAG CB9FB8927C9DB1EEA1B5945BDDBA2E93F737DCF6844F422BCA7E7AE1A2E2A983
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.MaterialInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.WOMaterialInfoRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.TcmBondingMaterialLabelInformationRequestDTO;
import com.tiptech.tipqaservices.service.TCMInventoryMasterService;
import com.tiptech.tipqaservices.service.TCMWORelationsService;
import com.tiptech.tipqaservices.service.TemperatureControlledMaterialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import static com.tiptech.tipqaweb.controller.TCMInventoryMasterController.logger;

@Controller
@ResponseBody
@RequestMapping(value = "label")
public class LabelController {
    private final TCMWORelationsService woRelationService;
    private final TCMInventoryMasterService inventoryService;
    private final TemperatureControlledMaterialService temperatureControlledMaterialService;

    @Autowired
    public LabelController(
            TCMWORelationsService woRelationService,
            TCMInventoryMasterService inventoryService,
            TemperatureControlledMaterialService temperatureControlledMaterialService
    ) {
        this.woRelationService = woRelationService;
        this.inventoryService = inventoryService;
        this.temperatureControlledMaterialService = temperatureControlledMaterialService;
    }

    @PutMapping(path = "getWOMaterialInfo")
    public ResponseEntity getWOMaterialInformation(@RequestBody WOMaterialInfoRequestDTO request) {
        try {
            if(request.getScreenName() != null && (request.getScreenName().equals("materialAllocation") || request.getScreenName().equals("viewAllocation"))) {
                return ResponseEntity.status(200).body(new ResponseDTO<>(woRelationService.getMaterialInfoForMaterialAllocation(
                    request.getParentWorkOrder(),
                    "A".equals(request.getrStatus())
                )));
            } else {
                return ResponseEntity.status(200).body(new ResponseDTO<>(woRelationService.getMaterialInfo(
                        request.getParentWorkOrder(),
                        "A".equals(request.getrStatus())
                )));
            }
        } catch (Exception e) {
            return ResponseEntity.status(200).body(new ResponseDTO<>(e));
        }
    }

    @PutMapping(path = "getTcmBondingMaterialInfo")
    public ResponseEntity getTcmBondingMaterialInfo(@RequestBody TcmBondingMaterialLabelInformationRequestDTO request) {
        try {
            request.validate();
            return ResponseEntity.status(200).body(new ResponseDTO<>(temperatureControlledMaterialService.getBondingMaterialInformation(
                    request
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
                    "A".equals(request.getrStatus()),
                    request.getBusinessUnit()
            )));
        } catch (Exception e) {
            return ResponseEntity.status(200).body(new ResponseDTO<>(e));
        }
    }
    
    @PutMapping(path = "printMaterialLabel")
    public ResponseEntity<byte[]> downloadMaterialLabel(@RequestBody MaterialInfoRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        
        try {
            if (req != null && req.validate()) {
                ReportResponseDTO attachment = inventoryService.generateMaterialLabel(req);
                byte[] contents = attachment.getAttachment();
                HttpHeaders headers = new HttpHeaders();
                String filename = attachment.getFilename();
                headers.setContentType(MediaType.APPLICATION_PDF);
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                .filename(filename)
                .build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "printBondingMaterialLabel", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadBondingMaterialLabel(@RequestBody TcmBondingMaterialLabelInformationRequestDTO req){
        ResponseEntity<byte[]> response = null;
        
        try {
            if (req != null && req.validate()) {
                ReportResponseDTO attachment = temperatureControlledMaterialService.generateBondingMaterialLabel(req);
                byte[] contents = attachment.getAttachment();
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                .filename(filename)
                .build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "printViewAllocationsLabel", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadViewAllocationsLabel(@RequestBody WOMaterialInfoRequestDTO req){
        ResponseEntity<byte[]> response = null;

        try {
            if (req != null) {
                ReportResponseDTO attachment = temperatureControlledMaterialService.generateViewAllocationsLabel(req);
                byte[] contents = attachment.getAttachment();
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                        .filename(filename)
                        .build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "printWorkOrderRelationsLabel", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadWORelationsLabel(@RequestBody WOMaterialInfoRequestDTO req){
        ResponseEntity<byte[]> response = null;

        try {
            if (req != null) {
                ReportResponseDTO attachment = temperatureControlledMaterialService.generateWorkOrderRelationsLabel(req);
                byte[] contents = attachment.getAttachment();
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = attachment.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                        .filename(filename)
                        .build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
}
