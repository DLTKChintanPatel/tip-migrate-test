// LINT_TAG 112DEEAB12A96A37DD58AB091DBF3A26C8844C7A08D03AA22E9EBAF53A276C40
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.RiResultSerialLabelGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.service.RiResultLabelGenerateService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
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

    @RequestMapping(value = "ri/downloadLabel", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadLabel(@RequestBody RiResultSerialLabelGenerateRequestDTO request) {
        ResponseEntity<byte[]> response = null;
        try {
            ReportResponseDTO attachment = riResultLabelGenerateService.generateLabel(request);
            byte[] contents = attachment.getAttachment();
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            String filename = attachment.getFilename();
            ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                    .filename(filename)
                    .build();
            headers.setContentDisposition(contentDisposition);
            headers.add("Access-Control-Expose-Headers", "Content-Disposition");
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
}
