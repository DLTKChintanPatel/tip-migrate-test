// LINT_TAG B44264FEFEC68ADFA1B9C8F4DBE6CF478E0972E0F7E8A1E09CA27341302E6971
package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.GtTransactionOutCvsDTO;
import com.tiptech.tipqadatamodel.dto.TestInspectionCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.service.TestInspectionCSVFileGenerateService;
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

import javax.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;

/**
 *
 * @author Anand
 */
@RestController(value = "TestInspectorCSVFileGenerateController")
public class TestInspectorCSVFileGenerateController {

    final static Logger logger = LogManager.getLogger(TestInspectorCSVFileGenerateController.class);

    @Autowired
    TestInspectionCSVFileGenerateService testInspectionCSVFileGenerateService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/sn/downloadCSV", method = RequestMethod.POST)
    public ResponseEntity<byte[]> csvGenerate(@ModelAttribute("data") byte[] data) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmSnTestInsp5"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                TestInspectionCSVGenerateRequestDTO req = new ObjectMapper().readValue(data, TestInspectionCSVGenerateRequestDTO.class);
                String fileName = System.getProperty("user.home") + "/sn_insp.csv";
                ReportResponseDTO attachment = testInspectionCSVFileGenerateService.generateCSV(fileName, req);
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
