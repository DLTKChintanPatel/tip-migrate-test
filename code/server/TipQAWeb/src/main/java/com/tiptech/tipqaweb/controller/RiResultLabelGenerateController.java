// LINT_TAG 781489F6E76ED64EA7690F1D82CB0B82B10D80274EAD9D29148281510DF1F117
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.RiResultLabelGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.service.RiResultLabelGenerateService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.ServletContext;

/**
 *
 * @author Dhaivat
 */

@RestController(value = "RiResultLabelGenerateController")
public class RiResultLabelGenerateController {

    final static Logger logger = LogManager.getLogger(RiResultLabelGenerateController.class);

    @Autowired
    ServletContext context;

    @Autowired
    RiResultLabelGenerateService riResultLabelGenerateService;

    public RiResultLabelGenerateController() {
    }
    @RequestMapping(value = "ri/downloadLabel", method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadLabel(@ModelAttribute("data") byte[] data) {
        ResponseEntity<byte[]> response = null;
        try {
            ReportResponseDTO attachment = riResultLabelGenerateService.generateLabel(new ObjectMapper().readValue(data, RiResultLabelGenerateRequestDTO.class));
            byte[] contents = attachment.getAttachment();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            String filename = attachment.getFilename();
            headers.setContentDispositionFormData("attachment", filename);
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            //ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
        return response;
    }
}
