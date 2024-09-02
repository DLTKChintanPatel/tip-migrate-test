// LINT_TAG F2B9C57D287CFC73523B001CBAB9EB0EE0CC5C56F51BC6731BD037AD4D813119
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.MaterialInfoRequestDTO;
import com.tiptech.tipqadatamodel.dto.ResponseDTO;
import com.tiptech.tipqadatamodel.dto.WOMaterialInfoRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.TcmBondingMaterialLabelInformationRequestDTO;
import com.tiptech.tipqaservices.service.TCMInventoryMasterService;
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

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@Controller
@ResponseBody
@RequestMapping(value = "label")
public class LabelController {
    private final TCMInventoryMasterService inventoryService;
    private final TemperatureControlledMaterialService temperatureControlledMaterialService;

    @Autowired
    private HttpSession httpSession;

    @Autowired
    public LabelController(
            TCMInventoryMasterService inventoryService,
            TemperatureControlledMaterialService temperatureControlledMaterialService
    ) {
        this.inventoryService = inventoryService;
        this.temperatureControlledMaterialService = temperatureControlledMaterialService;
    }

    @PutMapping(path = "getMaterialInfo")
    public ResponseEntity getMaterialInformation(@RequestBody MaterialInfoRequestDTO request) {
        //this end-point is not being called from front-end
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmTransactionIn998", "TCMfrmViewTransactions998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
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
    
    @RequestMapping(value = "printBondingMaterialLabel", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadBondingMaterialLabel(@RequestBody TcmBondingMaterialLabelInformationRequestDTO req){
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmViewTransactions998", "TCMfrmTransactionOut998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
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

    @RequestMapping(value = "printViewAllocationsLabel", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadViewAllocationsLabel(@RequestBody WOMaterialInfoRequestDTO req){
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmMaterialAllocation998", "TCMfrmViewAllocations998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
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

    @RequestMapping(value = "printWorkOrderRelationsLabel", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadWORelationsLabel(@RequestBody WOMaterialInfoRequestDTO req){
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"TCMfrmWorkOrderRelation998"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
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
