// LINT_TAG 61B1C601CEE04198530E7196B0B08687DD148400002EAA05C8F087C88C765860

package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.ObjectWriter;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.DmCreateAttachmentWithoutContentDTO;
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
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectOutputStream;
import java.nio.charset.StandardCharsets;


@RestController(value = "ImportExportBuSettingsController")
public class ImportExportBuSettingsController {

    final static Logger logger = LogManager.getLogger(ConfigurationController.class);

    @Autowired
    ImportExportBuSettingsService importExportBuSettingsService;

    @RequestMapping(value = "/importexportbusettings/typelists", method = RequestMethod.PUT)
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

    @RequestMapping(value = "/importexportbusettings/exportbusettings", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> exportBuSettings(@RequestBody ExportBuSettingsRequestDTO req) {
        ResponseEntity<byte[]> response = null;

        try {
            byte[] contents;
            ExportTypeSettingsResponseDTO exportData = importExportBuSettingsService.exportBuSettings(req);
            ObjectWriter ow = new ObjectMapper().writer().withDefaultPrettyPrinter();
            String jsonFile = ow.writeValueAsString(exportData);
            contents = jsonFile.getBytes(StandardCharsets.UTF_8);
//            ByteArrayOutputStream bos = new ByteArrayOutputStream();
//            ObjectOutputStream out = null;
//            try {
//                out = new ObjectOutputStream(bos);
//                out.writeObject(jsonFile);
//                out.flush();
//                contents = bos.toByteArray();
//
//            } finally {
//                try {
//                    bos.close();
//                } catch (IOException ex) {
//                    // ignore close exception
//                }
//            }

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            String filename = "BuExport.json";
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

    @RequestMapping(value = "/importexportbuSettings/importbusettings", method = RequestMethod.POST, consumes = {"multipart/form-data"})
    public BaseDTO importBuSettings(@RequestParam(name = "file", required = false) MultipartFile file, @RequestParam(name = "documentStoredAs", required = false) String documentStoredAs) {
        BaseDTO response = null;
        try {
            String json = new String(file.getBytes(), StandardCharsets.UTF_8);
            ObjectMapper mapper = new ObjectMapper();
            mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES,false);
            ExportTypeSettingsResponseDTO importData = mapper.readValue(json, ExportTypeSettingsResponseDTO.class);
            importExportBuSettingsService.importBuSettings((importData));
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new DmCreateAttachmentWithoutContentDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
