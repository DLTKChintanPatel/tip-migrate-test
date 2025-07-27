// LINT_TAG 8D76AF64EF9C7F3A1762FC7F7CF8AE63E993168962E01D9997BA95642B2A6325
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.UidLabelRequestDTO;
import com.tiptech.tipqaservices.service.UidLabelService;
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

import jakarta.servlet.ServletContext;

import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;

/**
 *
 * @author Dhaivat
 */

@RestController(value = "UidLabelController")
public class UidLabelController {

    final static Logger logger = LogManager.getLogger(UidLabelController.class);

    @Autowired
    ServletContext context;

    @Autowired
    UidLabelService uidLabelService;

    public UidLabelController() {
    }
    @RequestMapping(value = "/ri/generateUidLabel", consumes=APPLICATION_FORM_URLENCODED_VALUE, method=RequestMethod.POST)
    public ResponseEntity<byte[]> generateUidLabel(@ModelAttribute UidLabelRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        //this end-point is being called from tip-uid-form component
        try {
            if (req != null && req.validate()) {
                ReportResponseDTO attachment = uidLabelService.generateUidLabel(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                //ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                return response;
            }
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
