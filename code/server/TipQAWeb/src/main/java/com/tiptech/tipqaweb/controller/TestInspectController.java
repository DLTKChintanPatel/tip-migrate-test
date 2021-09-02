// LINT_TAG 76119F3771D79E9C839184063F3133FA4A6DE0985C943FEC3D2D5BA8CBFA9A78
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.OpenNcSnListRequestDTO;
import com.tiptech.tipqadatamodel.dto.OpenNcSnListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TraceElementStatusQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.ViewDpmResultsQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.pwAdminRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ComponentPartFromBOMRequestDTO;
import com.tiptech.tipqaservices.dto.ComponentRefDesFromBOMRequestDTO;
import com.tiptech.tipqaservices.dto.ComponentPartFromBOMResponseDTO;
import com.tiptech.tipqaservices.dto.ComponentRefDesFromBOMResponseDTO;
import com.tiptech.tipqaservices.dto.SerialReworkRequestDTO;
import com.tiptech.tipqaservices.dto.SerialReworkResponseDTO;
import com.tiptech.tipqaservices.dto.SerialReworkScrapRequestDTO;
import com.tiptech.tipqaservices.dto.SerialReworkScrapResponseDTO;
import com.tiptech.tipqaservices.dto.SerialScrapRequestDTO;
import com.tiptech.tipqaservices.dto.SerialScrapResponseDTO;
import com.tiptech.tipqaservices.dto.SnParamsHistListResponseDTO;
import com.tiptech.tipqaservices.dto.SnProcReportTypeListDTO;
import com.tiptech.tipqaservices.dto.SnProcReportTypeSaveUpdateDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.SnPwAdminResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierFromReceiverRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierFromReceiverResponseDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodesRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierSiteCodesResponseDTO;
import com.tiptech.tipqaservices.dto.TestInspectCreateSetupRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectCreateSetupResponseDTO;
import com.tiptech.tipqaservices.dto.TestInspectDefectCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectDefectCodeResponseDTO;
import com.tiptech.tipqaservices.dto.TestInspectSaveRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectSaveResponseDTO;
import com.tiptech.tipqaservices.dto.TestInspectSerialRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectSerialResponseDTO;
import com.tiptech.tipqaservices.dto.TraceElementStatusQueryRequestDTO;
import com.tiptech.tipqaservices.dto.TraceElementStatusUpdateDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateSnSetupRequestDTO;
import com.tiptech.tipqaservices.dto.ViewDPMResultsQueryRequestDTO;
import com.tiptech.tipqaservices.service.SupplierService;
import com.tiptech.tipqaservices.service.TestInspectSaveService;
import com.tiptech.tipqaservices.service.TestInspectService;
import com.tiptech.tipqadatamodel.dto.InternalCustSerialNumRelQueryResultListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SerialNumberAssignmentsQueryResultListResponseDTO;
import com.tiptech.tipqadatamodel.dto.TraceElemTransactionsQueryResponseDTO;
import com.tiptech.tipqaservices.dto.GetTraceStatusInternCustSnRelHistRequestDTO;
import com.tiptech.tipqaservices.dto.GetTraceStatusInternCustSnRelHistResponseDTO;
import com.tiptech.tipqaservices.dto.InspectMachineFunctionResponseDTO;
import com.tiptech.tipqaservices.dto.InternalCustSerialNumRelQueryRequestDTO;
import com.tiptech.tipqaservices.dto.InternalCustSerialNumRelUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ModifyKeyDataSnAssignmentsRequestDTO;
import com.tiptech.tipqaservices.dto.SnSpecInstructionsRequestDTO;
import com.tiptech.tipqaservices.dto.SnSpecInstructionsResponseDTO;
import com.tiptech.tipqaservices.dto.SnTransHistListRequestDTO;
import com.tiptech.tipqaservices.dto.SnTransHistUpdateDelRequestDTO;
import com.tiptech.tipqaservices.dto.TraceElemTransactionsQueryRequestDTO;
import java.util.Random;

import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "TestInspectController")
public class TestInspectController {

    final static Logger logger = LogManager.getLogger(StandardDispController.class);

    @Autowired
    TestInspectService testInspectService;

    @Autowired
    SupplierService supplierService;

    @Autowired
    TestInspectSaveService testInspectSaveService;

    @RequestMapping(value = "/testInspect/getSetup", method = RequestMethod.PUT)
    public TestInspectCreateSetupResponseDTO getSetup(@RequestBody TestInspectCreateSetupRequestDTO request) {
        TestInspectCreateSetupResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getTestInspectSetup(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TestInspectCreateSetupResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/testInspect/getTestInspectSetup", method = RequestMethod.PUT)
    public TestInspectCreateSetupResponseDTO getTestInspectSetup(@RequestBody TestInspectCreateSetupRequestDTO request) {
        TestInspectCreateSetupResponseDTO response = null;
        try {

            response = testInspectService.getTestInspectionSetup(request);

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TestInspectCreateSetupResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/testInspect/getDefectCodeListByOperation", method = RequestMethod.PUT)
    public TestInspectDefectCodeResponseDTO getDefectCodeListByOperation(@RequestBody TestInspectDefectCodeListRequestDTO request) {
        TestInspectDefectCodeResponseDTO response = null;
        try {
           if(request != null && request.validate()) {
               response = testInspectService.getDefectCodeList(request);
           }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TestInspectDefectCodeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/testInspect/getTestInspectSerialAssign", method = RequestMethod.PUT)
    public TestInspectSerialResponseDTO getTestInspectSerialAssign(@RequestBody TestInspectSerialRequestDTO request) {
        TestInspectSerialResponseDTO response = null;
        try {
            if(request != null && request.validate()) {
                response = testInspectService.getSerialAssing(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TestInspectSerialResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


    @RequestMapping(value = "/testInspect/serialDestroyedScrap", method = RequestMethod.PUT)
    public SerialReworkScrapResponseDTO getSerialDestroyedOrScrap(@RequestBody SerialReworkScrapRequestDTO request) {
        SerialReworkScrapResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getSerialDestroyedOrScrap(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SerialReworkScrapResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/testInspect/serialScrap", method = RequestMethod.PUT)
    public SerialScrapResponseDTO getSerialScrap(@RequestBody SerialScrapRequestDTO request) {
        SerialScrapResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getScrappedResponse(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SerialScrapResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/testInspect/serialRework", method = RequestMethod.PUT)
    public SerialReworkResponseDTO getSerialRework(@RequestBody SerialReworkRequestDTO request) {
        SerialReworkResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getReworkResponse(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SerialReworkResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/testInspect/getComponentRefDesFromBOM", method = RequestMethod.PUT)
    public ComponentRefDesFromBOMResponseDTO getComponentRefDesFromBOM(@RequestBody ComponentRefDesFromBOMRequestDTO request) {
        ComponentRefDesFromBOMResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getComponentRefDesFromBOM(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ComponentRefDesFromBOMResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "testInspect/getComponentPartFromBOM", method = RequestMethod.PUT)
    public ComponentPartFromBOMResponseDTO getComponentPartFromBOM(@RequestBody ComponentPartFromBOMRequestDTO request) {
        ComponentPartFromBOMResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getComponentPartFromBOM(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ComponentPartFromBOMResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "testInspect/getSupplierFromReceiver", method = RequestMethod.PUT)
    public SupplierFromReceiverResponseDTO getSupplierFromReceiver(@RequestBody SupplierFromReceiverRequestDTO request) {
        SupplierFromReceiverResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getSupplierFromReceiver(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierFromReceiverResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "testInspect/getSupplierSiteCodes", method = RequestMethod.PUT)
    public SupplierSiteCodesResponseDTO getSupplierSiteCodes(@RequestBody SupplierSiteCodesRequestDTO request) {
        SupplierSiteCodesResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = supplierService.getSupplierSiteCodes(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new SupplierSiteCodesResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/testInspect/saveTestInspect", method = RequestMethod.PUT)
    public TestInspectSaveResponseDTO saveTestInspect(@RequestBody TestInspectSaveRequestDTO request) {
        TestInspectSaveResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectSaveService.saveTestInspect(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new TestInspectSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "testInspect/getOpenNcSnList", method = RequestMethod.PUT)
    public OpenNcSnListResponseDTO getOpenNcSnList(@RequestBody OpenNcSnListRequestDTO request){
        OpenNcSnListResponseDTO response = null;
        try {
            if(request != null) {
                response = testInspectService.getOpenNcSerialNumbers(request);
            }
        }
        catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new OpenNcSnListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "sn/pwAdmin", method = RequestMethod.PUT)
    public @ResponseBody
    SnPwAdminResponseDTO getPwAdmin(@RequestBody pwAdminRequestDTO req) {
        SnPwAdminResponseDTO response = null;
        try {
//            if (req != null && req.validate()) {
                response = testInspectService.getPwAdmin();
//            }
        } catch (Exception e) {
            response = new SnPwAdminResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/viewDpmResultsQuery", method = RequestMethod.PUT)
    public @ResponseBody
    ViewDpmResultsQueryResponseDTO getViewDpmResultsQueryResult(@RequestBody ViewDPMResultsQueryRequestDTO req) {
        ViewDpmResultsQueryResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = testInspectService.getViewDpmResultsQueryResult(req);
            }
        } catch (Exception e) {
            response = new ViewDpmResultsQueryResponseDTO();
            logger.error(e.getMessage(), e);
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "sn/snParamsHistList", method = RequestMethod.PUT)
    public @ResponseBody
    SnParamsHistListResponseDTO getViewDpmResultsQueryResult() {
        SnParamsHistListResponseDTO response = null;
        try {
               response = testInspectService.getSnParamsHistoryList();
        } catch (Exception e) {
            response = new SnParamsHistListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/updateSnSetup", method = RequestMethod.PUT)
    public @ResponseBody
    UpdateSnSetupRequestDTO updateSnSetupParams(@RequestBody UpdateSnSetupRequestDTO request) {
        UpdateSnSetupRequestDTO response = null;
        try {
            response = testInspectService.updateSnSetup(request);
        } catch (Exception e) {
            response = new UpdateSnSetupRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/getSnProcReportTypeList", method = RequestMethod.PUT)
    public @ResponseBody
    SnProcReportTypeListDTO getSnProcReportTypeList() {
        SnProcReportTypeListDTO response = null;
        try {
               response = testInspectService.getSnRptTypeList();
        } catch (Exception e) {
            response = new SnProcReportTypeListDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "sn/saveUpdateDelSnProcRptType", method = RequestMethod.PUT)
    public @ResponseBody
    SnProcReportTypeSaveUpdateDeleteRequestDTO saveUpdateDeleteSnProcRptType(@RequestBody SnProcReportTypeSaveUpdateDeleteRequestDTO request) {
        SnProcReportTypeSaveUpdateDeleteRequestDTO response = null;
        try {
            response = testInspectService.saveUpdateDeleteSnProcRptType(request);
        } catch (Exception e) {
            response = new SnProcReportTypeSaveUpdateDeleteRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/getTraceElementStatusQueryResult", method = RequestMethod.PUT)
    public @ResponseBody
    TraceElementStatusQueryResponseDTO getTraceElementStatusQueryResult(@RequestBody TraceElementStatusQueryRequestDTO request) {
        TraceElementStatusQueryResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getTraceElementStatusQueryResult(request);
            }
        } catch (Exception e) {
            response = new TraceElementStatusQueryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/updateDelTraceElementStatus", method = RequestMethod.PUT)
    public @ResponseBody
    TraceElementStatusUpdateDeleteRequestDTO updateDelTraceElementStatus(@RequestBody TraceElementStatusUpdateDeleteRequestDTO request) {
        TraceElementStatusUpdateDeleteRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.updateDelTraceElementStatusRecord(request);
            }
        } catch (Exception e) {
            response = new TraceElementStatusUpdateDeleteRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/getTraceElementStatusHistory", method = RequestMethod.PUT)
    public @ResponseBody
    GetTraceStatusInternCustSnRelHistResponseDTO getTraceElementStatusHistoryList(@RequestBody GetTraceStatusInternCustSnRelHistRequestDTO request) {
        GetTraceStatusInternCustSnRelHistResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getSnTransCurrHistList(request);
            }
        } catch (Exception e) {
            response = new GetTraceStatusInternCustSnRelHistResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/getInternalCustSerialNumRelQueryResultList", method = RequestMethod.PUT)
    public @ResponseBody
    InternalCustSerialNumRelQueryResultListResponseDTO getInternalCustSerialNumRelQueryResultList(@RequestBody InternalCustSerialNumRelQueryRequestDTO request) {
        InternalCustSerialNumRelQueryResultListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getInternalCustSerialNumRelQueryResult(request);
            }
        } catch (Exception e) {
            response = new InternalCustSerialNumRelQueryResultListResponseDTO();
            logger.error(e.getMessage(), e);
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "sn/updateInternalCustSerialNumRel", method = RequestMethod.PUT)
    public @ResponseBody
    InternalCustSerialNumRelUpdateRequestDTO updateInternalCustSerialNumRel(@RequestBody InternalCustSerialNumRelUpdateRequestDTO request) {
        InternalCustSerialNumRelUpdateRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.updateGSerialAssignRecord(request);
            }
        } catch (Exception e) {
            response = new InternalCustSerialNumRelUpdateRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/getGSerialAssignHistList", method = RequestMethod.PUT)
    public @ResponseBody
    GetTraceStatusInternCustSnRelHistResponseDTO getGSerialAssignHistList(@RequestBody GetTraceStatusInternCustSnRelHistRequestDTO request) {
        GetTraceStatusInternCustSnRelHistResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getGSerialAssignHist(request);
            }
        } catch (Exception e) {
            response = new GetTraceStatusInternCustSnRelHistResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/getTraceElemTransactionsQueryResult", method = RequestMethod.PUT)
    public @ResponseBody
    TraceElemTransactionsQueryResponseDTO getTraceElementTransactionsQueryResultList(@RequestBody TraceElemTransactionsQueryRequestDTO request) {
        TraceElemTransactionsQueryResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getTraceElementTransactionsQueryResult(request);
            }
        } catch (Exception e) {
            response = new TraceElemTransactionsQueryResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/updateDelTraceElemTransactions", method = RequestMethod.PUT)
    public @ResponseBody
    SnTransHistUpdateDelRequestDTO updateDelTraceElemTransactions(@RequestBody SnTransHistUpdateDelRequestDTO request) {
        SnTransHistUpdateDelRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.updateDelTraceElementTransactionsRecord(request);
            }
        } catch (Exception e) {
            response = new SnTransHistUpdateDelRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/getTraceElementTransactionsAuditTrail", method = RequestMethod.PUT)
    public @ResponseBody
    GetTraceStatusInternCustSnRelHistResponseDTO getTraceElementTransactionsAuditTrail(@RequestBody GetTraceStatusInternCustSnRelHistRequestDTO request) {
        GetTraceStatusInternCustSnRelHistResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getTraceElemTransactionsHistory(request);
            }
        } catch (Exception e) {
            response = new GetTraceStatusInternCustSnRelHistResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/getSnSpecInstructionsForSnTransHist", method = RequestMethod.PUT)
    public @ResponseBody
    SnSpecInstructionsResponseDTO getSnSpecInstructionsForSnTransHist(@RequestBody SnSpecInstructionsRequestDTO request) {
        SnSpecInstructionsResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getSnSpecInstructionsForSnTransHist(request);
            }
        } catch (Exception e) {
            response = new SnSpecInstructionsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/getSerialNumberAssignmentsQueryResult", method = RequestMethod.PUT)
    public @ResponseBody
    SerialNumberAssignmentsQueryResultListResponseDTO getSerialNumberAssignmentsQueryResult(@RequestBody InternalCustSerialNumRelQueryRequestDTO request) {
        SerialNumberAssignmentsQueryResultListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getSerialNumberAssignmentsQueryResult(request);
            }
        } catch (Exception e) {
            response = new SerialNumberAssignmentsQueryResultListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/modifyKeyDataSnAssignment", method = RequestMethod.PUT)
    public @ResponseBody
    ModifyKeyDataSnAssignmentsRequestDTO snAssignmentsModiyKeyData(@RequestBody ModifyKeyDataSnAssignmentsRequestDTO request) {
        ModifyKeyDataSnAssignmentsRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.snAssignmentsModiyKeyData(request);
            }
        } catch (Exception e) {
            response = new ModifyKeyDataSnAssignmentsRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "sn/getSnTransactionsList", method = RequestMethod.PUT)
    public @ResponseBody
    SnTransHistListRequestDTO snAssignmentsModiyKeyData(@RequestBody SnTransHistListRequestDTO request) {
        SnTransHistListRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = testInspectService.getsnTransHistList(request);
            }
        } catch (Exception e) {
            response = new SnTransHistListRequestDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "/cm/inspectionMachineFunction", method = RequestMethod.GET)
    public InspectMachineFunctionResponseDTO inspectMachineFunction(@RequestParam(name = "deviceId", required = false) String deviceId, @RequestParam(name = "testName", required = false) String testName, @RequestParam(name = "orderNumber", required = false) String orderNumber,  @RequestParam(name = "operationCode", required = false) String operationCode) {
        InspectMachineFunctionResponseDTO response = new InspectMachineFunctionResponseDTO();
        Random rand = new Random();
        long value = rand.nextInt(50);
        response.setValue(value);
        response.setTestName(testName);
        return response;
    }
}
