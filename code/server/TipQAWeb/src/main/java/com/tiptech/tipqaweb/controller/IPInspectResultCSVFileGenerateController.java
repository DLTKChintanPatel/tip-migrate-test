// LINT_TAG 2CF2A6CB1A9ACAE6142B02D3A02AA43EC4B9226B173BF4876409B5EDDE24B8AC
package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqaservices.dto.IPInspectResultCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.DataDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.service.IPInspectResultCSVFileGenerateService;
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

/**
 *
 * @author Anand
 */
@RestController(value = "IPInspectResultCSVFileGenerateController")
public class IPInspectResultCSVFileGenerateController {

    final static Logger logger = LogManager.getLogger(IPInspectResultCSVFileGenerateController.class);

    @Autowired
    IPInspectResultCSVFileGenerateService ipInspectResultCSVFileGenerateService;

    @RequestMapping(value = "/ip/downloadCSV", method = RequestMethod.POST)
    public ResponseEntity<byte[]> csvGenerate(@ModelAttribute DataDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            String fileName = System.getProperty("user.home")+"/ip_insp.csv";
            IPInspectResultCSVGenerateRequestDTO reqConverted = (new ObjectMapper()).readValue(req.getData(), IPInspectResultCSVGenerateRequestDTO.class);
            ReportResponseDTO attachment = ipInspectResultCSVFileGenerateService.generateCSV(fileName, reqConverted);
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
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
}
