// LINT_TAG 68BABC7CE477DFEB561C1722561D294C7504B5CF4A89C6600EF7E9A73D66FEC6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.aspect.LoggableProcessScreen;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.InspectionPlanResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.service.AttachmentsService;
import com.tiptech.tipqaservices.service.BidCalculatorService;
import com.tiptech.tipqaservices.service.ItemMasterService;
import com.tiptech.tipqaservices.service.PurchasingDetailService;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqaweb.controller.TCMInventoryMasterController.logger;
import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;

/**
 *
 * @author mwi
 */
@RestController(value = "SupplierManagementController")
public class SupplierManagementController {

    final static Logger logger = LogManager.getLogger(SupplierManagementController.class);

    @Autowired
    PurchasingDetailService purchasingDetailService;

    @Autowired
    BidCalculatorService bidCalculatorService;

    @Autowired
    ItemMasterService itemMasterService;

    @Autowired
    AttachmentsService attachmentService;

    @Autowired
    private HttpSession httpSession;
    
    @LoggableList
    @RequestMapping(value = "/SupplierManagement/getPurchasingDetailList", method = RequestMethod.PUT)
    public @ResponseBody
    List<PurchasingDetailListResponseDTO> getPurchasingDetailList(@RequestBody PurchasingDetailListRequestDTO req) {
        List<PurchasingDetailListResponseDTO> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.getPurchasingDetailList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new PurchasingDetailListResponseDTO());
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.get(0).setMessage(message);
            response.get(0).setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        }
        return response;
    }

    @LoggableProcessScreen
    @RequestMapping(value = "/SupplierManagement/getPurchasingDetail", method = RequestMethod.PUT)
    public @ResponseBody
    PurchasingDetailResponseDTO getPurchasingDetail(@RequestBody PurchasingDetailRequestDTO req) {
        PurchasingDetailResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2","RIfrmRiRecord70", "RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.getPurchasingDetail(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PurchasingDetailResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/getPurchasingDetailDataShipment", method = RequestMethod.PUT)
    public @ResponseBody
    PurchasingDetailResponseDTO getPurchasingDetailShipment(@RequestBody PurchasingDetailRequestDTO req) {
        PurchasingDetailResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2","RIfrmRiRecord70", "RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.getPurchasingDetailShipment(req);
            }
          }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PurchasingDetailResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/getPurchasingDetailDataReceipts", method = RequestMethod.PUT)
    public @ResponseBody
    PurchasingDetailResponseDTO getPurchasingDetailReceipts(@RequestBody PurchasingDetailRequestDTO req) {
        PurchasingDetailResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2","RIfrmRiRecord70", "RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.getPuchasingDetailReceiptsMbuCbuEnabled(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PurchasingDetailResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/deletePO", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO deletePO (@RequestBody PurchasingDetailRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = purchasingDetailService.deletePO(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new PurchasingDetailResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/reactivatePO", method = RequestMethod.PUT)
    public @ResponseBody
    BaseDTO reactivatePO (@RequestBody PurchasingDetailRequestDTO req) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    response = purchasingDetailService.reactivatePO(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new PurchasingDetailResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/getPurchasingDetailClauseCodeList", method = RequestMethod.PUT)
    public @ResponseBody
    List<PurchasingDetailClauseListResponseDTO> getPurchasingDetailClause(@RequestBody PurchasingDetailClauseListRequestDTO req) {
        List<PurchasingDetailClauseListResponseDTO> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"MDfrmCommodity953", "MDfrmPartGroup953", "RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.getPurchasingDetailClauseCodeList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new PurchasingDetailClauseListResponseDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/createPurchasingDetailClause", method = RequestMethod.PUT)
    public @ResponseBody
    PurchasingDetailClauseCreateResponseDTO createPurchasingDetailClause(@RequestBody PurchasingDetailClauseCreateRequestDTO req) {
        PurchasingDetailClauseCreateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.createPurchasingDetailClause(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PurchasingDetailClauseCreateResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/deletePurchasingDetailClause", method = RequestMethod.PUT)
    public @ResponseBody
    PurchasingDetailClauseDeleteResponseDTO deletePurchasingDetailClause(@RequestBody PurchasingDetailClauseDeleteRequestDTO req) {
        PurchasingDetailClauseDeleteResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.deletePurchasingDetailClause(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PurchasingDetailClauseDeleteResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/getPoAuditTrail", method = RequestMethod.PUT)
    public @ResponseBody
    PurchasingDetailAuditTrailResponseDTO getPoAuditTrail(@RequestBody PurchasingDetailRequestDTO req) {
        PurchasingDetailAuditTrailResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.getPoAuditTrail(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PurchasingDetailAuditTrailResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/SupplierManagement/getFullPoAuditTrail", method = RequestMethod.PUT)
    public @ResponseBody
    FullPurchasingDetailAuditTrailResponseDTO getFullPoAuditTrail(@RequestBody PurchasingDetailRequestDTO req) {
        FullPurchasingDetailAuditTrailResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                return purchasingDetailService.getFullPoAuditTrail(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FullPurchasingDetailAuditTrailResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/getSupplierData", method = RequestMethod.PUT)
    public @ResponseBody
    BidCalculatorResponseDTO getSupplierData(@RequestBody BidCalculatorRequestDTO req) {
        BidCalculatorResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSRBidCalc3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return bidCalculatorService.getSupplierData(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BidCalculatorResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/getPartInfo", method = RequestMethod.PUT)
    public @ResponseBody
    GItemMasterPartInfoResponseDTO getPartInfo(@RequestBody GItemMasterPartInfoRequestDTO req) {
        GItemMasterPartInfoResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SRfrmSRBidCalc3"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return itemMasterService.getPartInfo(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GItemMasterPartInfoResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/purchasingDetailUpdate", method = RequestMethod.PUT)
    public @ResponseBody
    PurchasingDetailUpdateResponseDTO purchasingDetailUpdate(@RequestBody PurchasingDetailUpdateRequestDTO req) {
        PurchasingDetailUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.processPurchasingDetailUpdate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PurchasingDetailUpdateResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/purchasingDetailMassUpdate", method = RequestMethod.PUT)
    public @ResponseBody
    PurchasingDetailMassUpdateResponseDTO purchasingDetailMassUpdate(@RequestBody PurchasingDetailMassUpdateRequestDTO req) {
        PurchasingDetailMassUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.processPurchasingDetailMassUpdate(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PurchasingDetailMassUpdateResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/getRouteCodeList", method = RequestMethod.PUT)
    public @ResponseBody
    List<GRouteCodeResponseDTO> getRouteCodeList(@RequestBody BaseRequestDTO req) {
        List<GRouteCodeResponseDTO> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.getRouteCodeList(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new GRouteCodeResponseDTO());
            response.get(0).setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/getRatingHistoryList", method = RequestMethod.PUT)
    public @ResponseBody
    List<GRouteCodeResponseDTO> getRatingHistoryList(@RequestBody BaseRequestDTO req) {
        List<GRouteCodeResponseDTO> response = null;
        //this end-point is not being called from front-end
        try {
            if (req != null && req.validate()) {
                return purchasingDetailService.getRouteCodeList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ArrayList();
            response.add(new GRouteCodeResponseDTO());
            response.get(0).setMessage(e.getMessage());

        }
        return response;
    }

    @RequestMapping(value = "/SupplierManagement/getInspectionPlans", method = RequestMethod.PUT)
    public @ResponseBody
    InspectionPlanResponseDTO getPoInspectionPlans(@RequestBody InspectionPlanRequestDTO req) {
        InspectionPlanResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.getInspectionPlans(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new InspectionPlanResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/sqm/downloadUserGuide", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadSqmReport() {
        //this end-point is being called from app.component
        try {

            ReportResponseDTO attachment = attachmentService.getSqmUserGuide();

            byte[] contents = attachment.getAttachment();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            String filename = attachment.getFilename();
            headers.setContentDispositionFormData("attachment", filename);
            headers.add("Access-Control-Expose-Headers", "Content-Disposition");
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);

            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/sfe/downloadUserGuide", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadSfeReport() {
        //this end-point is being called from app.component
        try {

            ReportResponseDTO attachment = attachmentService.getSfeUserGuide();

            byte[] contents = attachment.getAttachment();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
            String filename = attachment.getFilename();
            headers.setContentDispositionFormData("attachment", filename);
            headers.add("Access-Control-Expose-Headers", "Content-Disposition");
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);

            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/getPurchasingDetailForByReceiver", method = RequestMethod.PUT)
    public @ResponseBody
    PurchasingDetailResponseDTO getPurchasingDetailForByReceiver(@RequestBody PurchasingDetailRequestDTO req) {
        PurchasingDetailResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"NCfrmNcProcess65"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.getPurchasingDetailForByReceiver(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PurchasingDetailResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/SupplierManagement/reprocessPoLineItemRecords", method = RequestMethod.PUT)
    public @ResponseBody
    PurchasingDetailMassUpdateResponseDTO reprocessPoLineItemRecords(@RequestBody PurchasingDetailMassUpdateRequestDTO req) {
        PurchasingDetailMassUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRiPoLineItem2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (req != null && req.validate()) {
                    return purchasingDetailService.reprocessPoLineItemRecords(req);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PurchasingDetailMassUpdateResponseDTO();
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/printBidCalculator", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadBidCalculatorReport(@RequestBody BidCalculatorReportRequestDTO req){
        ResponseEntity<byte[]> response = null;

        try {
            if (req != null) {
                ReportResponseDTO attachment = bidCalculatorService.generateBidCalculatorReport(req);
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
