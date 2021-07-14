// LINT_TAG 61B1C601CEE04198530E7196B0B08687DD148400002EAA05C8F087C88C765860
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.ObjectWriter;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ExportBuSettingsRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ExportTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.ExportTypeSettingsResponseDTO;
import com.tiptech.tipqaservices.service.ImportExportBuSettingsService;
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

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectOutputStream;

/**
 *
 * @author Enosis
 */
@RestController(value = "ImportExportBuSettingsController")
public class ImportExportBuSettingsController {

    final static Logger logger = LogManager.getLogger(ConfigurationController.class);

    @Autowired
    ImportExportBuSettingsService importExportBuSettingsService;

    @RequestMapping(value = "/importExportBuSettings/typeLists", method = RequestMethod.PUT)
    public ExportTypeListResponseDTO getCapabilityCodeList(@RequestBody BaseRequestDTO req) {
        ExportTypeListResponseDTO response = null;
        try {
            response = importExportBuSettingsService.getExportTypeLists(req);
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new ExportTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    // WIP: Demo response type, will be changed later
    @RequestMapping(value = "/importExportBuSettings/exportBuSettings", method = RequestMethod.PUT)
    public ResponseEntity<byte[]>
    exportBuSettings(@RequestBody ExportBuSettingsRequestDTO req) {
        ResponseEntity<byte[]> response = null;

        try {
            byte[] contents;
            ExportTypeSettingsResponseDTO exportData = importExportBuSettingsService.exportBuSettings(req);
            ObjectWriter ow = new ObjectMapper().writer().withDefaultPrettyPrinter();
            String json = ow.writeValueAsString(exportData);
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            ObjectOutputStream out = null;
            try {
                out = new ObjectOutputStream(bos);
                out.writeObject(json);
                out.flush();
                contents = bos.toByteArray();

            } finally {
                try {
                    bos.close();
                } catch (IOException ex) {
                    // ignore close exception
                }
            }

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            String filename = "TWJ-2241.json";
            ContentDisposition contentDisposition = ContentDisposition.builder("inline").filename(filename).build();
            headers.setContentDisposition(contentDisposition);
            headers.add("Access-Control-Expose-Headers", "Content-Disposition");
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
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
