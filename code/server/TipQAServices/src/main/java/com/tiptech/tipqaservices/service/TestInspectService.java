// LINT_TAG 9CA64BC1EE646FDAF704270BE91052C4D374AADB07F89DD2B6D086B46005D067
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DefectCodesDAO;
import com.tiptech.tipqadatamodel.dao.GDpmResultsDAO;
import com.tiptech.tipqadatamodel.dao.GSerialAssignDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.OperationCustomPopupDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.RiTransactDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SerialReworkOrScrapDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.SnDevHistRptDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.SnSpecInstDAO;
import com.tiptech.tipqadatamodel.dao.StandardRemarkDAO;
import com.tiptech.tipqadatamodel.dao.TestInspectDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationCustomPopup;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GSerialAssignAudit;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.SnDevHistRpt;
import com.tiptech.tipqadatamodel.domain.SnPwadmin;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.SnTransCurrAudit;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.domain.SnTransHistAudit;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.InternalCustSerialNumRelQueryResponseObj;
import com.tiptech.tipqadatamodel.dto.InternalCustSerialNumRelQueryResultListResponseDTO;
import com.tiptech.tipqadatamodel.dto.OpenNcSnListRequestDTO;
import com.tiptech.tipqadatamodel.dto.OpenNcSnListResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeResponseDTO;
import com.tiptech.tipqadatamodel.dto.SerialNumberAssignmentsQueryResultListResponseDTO;
import com.tiptech.tipqadatamodel.dto.SerialNumberAssignmentsQueryResultObj;
import com.tiptech.tipqadatamodel.dto.SnRefDesignatorDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.SupplierSiteDTO;
import com.tiptech.tipqadatamodel.dto.TraceElemTransactionsQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.TraceElemTransactionsQueryResponseObj;
import com.tiptech.tipqadatamodel.dto.TraceElementQueryResponseObj;
import com.tiptech.tipqadatamodel.dto.TraceElementStatusQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.ViewDpmResultsQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.ViewDpmResultsResponse;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.ComponentPartFromBOMRequestDTO;
import com.tiptech.tipqaservices.dto.ComponentPartFromBOMResponseDTO;
import com.tiptech.tipqaservices.dto.ComponentRefDesFromBOMRequestDTO;
import com.tiptech.tipqaservices.dto.ComponentRefDesFromBOMResponseDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.GetTraceStatusInternCustSnRelHistRequestDTO;
import com.tiptech.tipqaservices.dto.GetTraceStatusInternCustSnRelHistResponseDTO;
import com.tiptech.tipqaservices.dto.InternalCustSerialNumRelQueryRequestDTO;
import com.tiptech.tipqaservices.dto.InternalCustSerialNumRelUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ModifyKeyDataSnAssignmentsRequestDTO;
import com.tiptech.tipqaservices.dto.OperationCustomPopup;
import com.tiptech.tipqaservices.dto.OperationCustomPopupField;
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
import com.tiptech.tipqaservices.dto.SnSpecInstructionsRequestDTO;
import com.tiptech.tipqaservices.dto.SnSpecInstructionsResponseDTO;
import com.tiptech.tipqaservices.dto.SnTransHistListRequestDTO;
import com.tiptech.tipqaservices.dto.SnTransHistUpdateDelRequestDTO;
import com.tiptech.tipqaservices.dto.SpecInstructionsDTO;
import com.tiptech.tipqaservices.dto.SupplierFromReceiverRequestDTO;
import com.tiptech.tipqaservices.dto.SupplierFromReceiverResponseDTO;
import com.tiptech.tipqaservices.dto.TestInspectCreateSetupRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectCreateSetupResponseDTO;
import com.tiptech.tipqaservices.dto.TestInspectDefectCodeListRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectDefectCodeResponseDTO;
import com.tiptech.tipqaservices.dto.TestInspectSerialRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectSerialResponseDTO;
import com.tiptech.tipqaservices.dto.TraceElemTransactionsQueryRequestDTO;
import com.tiptech.tipqaservices.dto.TraceElementStatusQueryRequestDTO;
import com.tiptech.tipqaservices.dto.TraceElementStatusUpdateDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateSnSetupRequestDTO;
import com.tiptech.tipqaservices.dto.ViewDPMResultsQueryRequestDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import static java.util.Objects.isNull;

@Service(value = "TestInspectService")
@Scope("singleton")
public class TestInspectService {

    @Autowired
    SnSetupDAO snSetupDAO;

    @Autowired
    OperationDAO operationDAO;

    @Autowired
    WorkOrderDAO workOrderDAO;

    @Autowired
    DefectCodesDAO defectCodesDAO;

    @Autowired
    ItemDAO itemDAO;

    @Autowired
    AttachmentsDAO attachmentsDAO;

    @Autowired
    StandardRemarkDAO standardRemarkDAO;

    @Autowired
    OperationCustomPopupDAO operationCustomPopupDAO;

    @Autowired
    SnSpecInstDAO snSpecInstDAO;

    @Autowired
    SerialReworkOrScrapDAO serialReworkOrScrapDAO;

    @Autowired
    TestInspectDAO testInspectDAO;

    @Autowired
    private ShopFloorDAO shopFloorDAO;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    MemoService memoService;

    @Autowired
    UserService userService;

    @Autowired
    RiTransactDAO riTransactDAO;

    @Autowired
    InspectionDAO ipTransactDAO;

    @Autowired
    private SecurityDAO securityDAO;

    @Autowired
    private ExportLicenseService exportLicenseSvc;

    @Autowired
    private GDpmResultsDAO gDpmResultsDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private SnDevHistRptDAO snDevHistRptDAO;

    @Autowired
    private SnProcDAO snProcDAO;

    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    SessionFactory sessionFactory;

    @Autowired
    CustomDataCaptureService customdataCaptureService;

    @Autowired
    OperationCodeService operationCodeService;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private AttachmentsService attachmentsService;

    final static Logger logger = LogManager.getLogger(TestInspectService.class);

    public TestInspectCreateSetupResponseDTO getTestInspectSetup(TestInspectCreateSetupRequestDTO requestDTO) throws Exception {
        if(isNull(requestDTO)) {
            throw new IllegalArgumentException(objToString(requestDTO, TestInspectCreateSetupRequestDTO.class));
        }
        TestInspectCreateSetupResponseDTO responseDTO = new TestInspectCreateSetupResponseDTO();

        responseDTO.setSnSetup(snSetupDAO.getSnSetup(requestDTO.getBusinessUnit()));
        List<String> businessUnits = businessUnitService.getBusinessUnitList(requestDTO.getBusinessUnit());

        responseDTO.setgWorkOrders(workOrderDAO.getGWorkOrder(requestDTO.getWorkOrder(), requestDTO.getBusinessUnit()));
        if (!isNull(requestDTO.getGOperationHistPk())) {
            responseDTO.setOperation(operationDAO.getOperationByHist(requestDTO.getGOperationHistPk()));
        } else if(responseDTO.getgWorkOrders() != null) {
            responseDTO.setOperation(operationDAO.getOperation(requestDTO.getOperationCode(),responseDTO.getgWorkOrders().getPlanNumber(), responseDTO.getgWorkOrders().getPlanRevision(),  businessUnits));
        } else {
            responseDTO.setOperation(operationDAO.getOperation(requestDTO.getOperationCode(),  businessUnits));
        }
        
        if(responseDTO.getOperation() == null) { // then it should be common operation
            responseDTO.setOperation(operationDAO.getOperation(requestDTO.getOperationCode(),  businessUnits));
        }

        if(isNull(responseDTO.getSnSetup()) || isNull(responseDTO.getOperation()) || isNull(responseDTO.getgWorkOrders())) {
            throw new IllegalArgumentException(objToString(responseDTO, TestInspectCreateSetupResponseDTO.class));
        }
        if(responseDTO.getOperation() != null) {
            responseDTO.setDefectCodeList(defectCodesDAO.getDefectCodesSN(responseDTO.getSnSetup(), requestDTO.getOperationCode(),
                    responseDTO.getOperation().getPlanNumber(), responseDTO.getOperation().getPlanRevision(), requestDTO.getMasterBusinessUnit()));
        } else {
            responseDTO.setDefectCodeList(defectCodesDAO.getDefectCodesSN(responseDTO.getSnSetup(), requestDTO.getOperationCode(), requestDTO.getMasterBusinessUnit()));
        }

        if(responseDTO.getgWorkOrders().getPartNumber() != null) {
            GItemMaster itemMaster = itemDAO.getItemMaster(responseDTO.getgWorkOrders().getPartNumber(), businessUnits);
            if(isNull(itemMaster)) {
                throw new IllegalArgumentException(objToString(itemMaster, GItemMaster.class));
            }
            if("T".equals(responseDTO.getSnSetup().getShowItemMasterPartRev())) {
                responseDTO.setItemMasterPartRev(itemMaster.getPartRevision());
            }
            responseDTO.setTraceBySerialNumber(itemMaster.getTraceBySerialNumber());
        }

        if("T".equals(responseDTO.getSnSetup().getUsingSpecInstructions())) {
            createSpecialInstructions(requestDTO, responseDTO);
        }

        if("Custom T/I Pop Up".equals(responseDTO.getOperation().getSnPopupType())) {
            responseDTO.setOperationCustomPopup(getOperationCustomPopup(requestDTO.getOperationCode(), requestDTO.getBusinessUnit()));
        }

        responseDTO.setStandardRemarksList(standardRemarkDAO.getStandardRemarks(businessUnits, "SN"));

        responseDTO.setSkillsToEmpList(userService.getGSkillsToEmpList(requestDTO.getLoginId(), requestDTO.getBusinessUnit()));

        responseDTO.setResultAttachmentGrp(attachmentsService.copyDmTemplates(responseDTO.getOperation().getAttachmentGrpTemplate(),
                    "G", "SN", responseDTO.getOperation().getBusinessUnit(), requestDTO.getBusinessUnit()));

        return responseDTO;
    }

    public TestInspectCreateSetupResponseDTO getTestInspectionSetup(TestInspectCreateSetupRequestDTO request) throws Exception {
        TestInspectCreateSetupResponseDTO response = new TestInspectCreateSetupResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        response.setSnSetup(snSetupDAO.getSnSetup(request.getBusinessUnit()));
        List<GDefectCodes> defectCodesList = new ArrayList<>();
        defectCodesList = defectCodesDAO.getGDefectCodes(businessUnits, "appliesToSn", "A");
        response.setDefectCodeList(defectCodesList);
        response.setStandardRemarksList(standardRemarkDAO.getStandardRemarks(businessUnits, "SN"));
        response.setSkillsToEmpList(userService.getGSkillsToEmpList(request.getLoginId(), request.getBusinessUnit()));
        return response;
    }

    @Transactional
    public TestInspectDefectCodeResponseDTO getDefectCodeList(TestInspectDefectCodeListRequestDTO request) {
        TestInspectDefectCodeResponseDTO responseDTO = new TestInspectDefectCodeResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());

        if (!isNull(request.getGOperationHistPk())) {
            responseDTO.setgOperation(operationDAO.getOperationByHist(request.getGOperationHistPk()));
        } else {
            responseDTO.setgOperation(operationDAO.getOperation(request.getOperationCode(), businessUnits));
        }

        if(responseDTO.getgOperation() != null) {
            responseDTO.setDefectCodesList(defectCodesDAO.getDefectCodesSN(request.getSnSetup(), request.getOperationCode(),
                    responseDTO.getgOperation().getPlanNumber(), responseDTO.getgOperation().getPlanRevision(), request.getMasterBusinessUnit()));
        } else {
            responseDTO.setDefectCodesList(defectCodesDAO.getDefectCodesSN(request.getSnSetup(), request.getOperationCode(), request.getMasterBusinessUnit()));
        }

        return responseDTO;
    }

    public TestInspectSerialResponseDTO getSerialAssing(TestInspectSerialRequestDTO req) {
        TestInspectSerialResponseDTO response = new TestInspectSerialResponseDTO();
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(req.getBusinessUnit());
        GSerialAssign gSerialAssign = null;
        if(snSetup == null) {
            gSerialAssign = gSerialAssignDAO.getGSerialAssignRecord(req.getSerialNumber(),
                    req.getPartNumber(), req.getBusinessUnit());
        } else {
            gSerialAssign = gSerialAssignDAO.getGSerialAssignRecord(req.getSerialNumber(),
                    req.getPartNumber(), req.getBusinessUnit(), snSetup.getSnUniqueOrSnPn());
        }
        if (!isNull(gSerialAssign)) {
            GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(gSerialAssign.getWorkOrder(), businessUnits);
            response.setgWorkOrders(gWorkOrders);
            response.setgSerialAssign(gSerialAssign);
        }
        return response;
    }


    private void createSpecialInstructions(TestInspectCreateSetupRequestDTO requestDTO, TestInspectCreateSetupResponseDTO responseDTO) throws SQLException {
        if(isNull(requestDTO)) {
            throw new IllegalArgumentException(objToString(requestDTO, TestInspectCreateSetupRequestDTO.class));
        }
        if(isNull(responseDTO)) {
            throw new IllegalArgumentException(objToString(responseDTO, TestInspectCreateSetupResponseDTO.class));
        }
        List<SnSpecInstructions> specInstList = snSpecInstDAO.getSpecInstructions(requestDTO.getWorkOrder(), responseDTO.getSnSetup().getSubstWorkOrder(), responseDTO.getgWorkOrders().getPartNumber(), responseDTO.getSnSetup().getSubstPartNumber(), requestDTO.getOperationCode(), responseDTO.getgWorkOrders().getPartRevision(), responseDTO.getSnSetup().getSubstPartRevSpecInst(), requestDTO.getStepOrder(), requestDTO.getSubStepOrder(), requestDTO.getBusinessUnit());
        boolean attachmentGrpFound = false;
        boolean attachmentGrpViewableFound = false;
        responseDTO.setSnSpecialInstructionText("");
        for(int i = 0; i < specInstList.size(); i++) {

            SpecInstructionsDTO specInst = new SpecInstructionsDTO();
            specInst.setSpecInstSn(specInstList.get(i).getSpecInstSn());
            specInst.setSpecInstRev(specInstList.get(i).getSpecInstRev());
            responseDTO.getSpecialInstructions().add(specInst);

            MemoRequestDTO memoReq = createMemoRequest(specInstList.get(i));

            MemoResponseDTO memo = memoService.getMemoText(memoReq, requestDTO.getBusinessUnit());
            responseDTO.setSnSpecialInstructionText(responseDTO.getSnSpecialInstructionText() + memo.getText() + (i != specInstList.size() - 1 ? "********************" : "") + "\n");
            responseDTO.setSnSpecialInstructionHtmlText((responseDTO.getSnSpecialInstructionHtmlText() != null ? responseDTO.getSnSpecialInstructionHtmlText() : "") + memo.getMemoHtml() + (i != specInstList.size() - 1 ? "********************" : "") + "\n");

            if(specInstList.get(i).getAttachmentGrp() > 0 && !attachmentGrpFound) {
                attachmentGrpFound = true;
                responseDTO.setAttachmentGrp((Long)specInstList.get(i).getAttachmentGrp());
            }

            if(specInstList.get(i).getAttachmentGrpViewable() > 0 && !attachmentGrpViewableFound) {
                attachmentGrpViewableFound = true;
                responseDTO.setAttachmentGrpViewable((Long)specInstList.get(i).getAttachmentGrpViewable());
                AttachmentResponseDTO attachmentResponseDTO = createAttachment(requestDTO, responseDTO);
                if(attachmentResponseDTO != null) {
                    responseDTO.setAttachment(attachmentResponseDTO.getAttachment());
                }
            }
        }
    }

    private MemoRequestDTO createMemoRequest(SnSpecInstructions snSpecInstructions) {
        if(isNull(snSpecInstructions)) {
            throw new IllegalArgumentException(objToString(snSpecInstructions, SnSpecInstructions.class));
        }
        MemoRequestDTO memoReq = new MemoRequestDTO();
        memoReq.setModuleType("SN");
        if(snSpecInstructions.getSpecInstMtsn() != null) {
            memoReq.setMtsn(snSpecInstructions.getSpecInstMtsn());
        }
        memoReq.setrStatus("A");
        return memoReq;
    }

    private AttachmentResponseDTO createAttachment(TestInspectCreateSetupRequestDTO requestDTO, TestInspectCreateSetupResponseDTO responseDTO) throws SQLException {
        if(isNull(requestDTO)) {
            throw new IllegalArgumentException(objToString(requestDTO, TestInspectCreateSetupRequestDTO.class));
        }
        if(isNull(responseDTO)) {
            throw new IllegalArgumentException(objToString(responseDTO, TestInspectCreateSetupResponseDTO.class));
        }
        AttachmentRequestDTO tempRequest = new AttachmentRequestDTO();
        tempRequest.setModuleType("SN");
        if(responseDTO.getAttachmentGrpViewable() != null) {
            tempRequest.setAttachmentGrp(responseDTO.getAttachmentGrpViewable());
        }
        tempRequest.setBusinessUnit(requestDTO.getBusinessUnit());
        tempRequest.setrStatus(responseDTO.getgWorkOrders().getRStatus());
        List<AttachmentResponseDTO> attachList;
        attachList = attachmentsDAO.getAttachmentList(tempRequest);
        if(attachList.size() > 0) {
            tempRequest.setAtSn(attachList.get(0).getAtSn());
            tempRequest.setAtRev(attachList.get(0).getAtRev());
        }
        AttachmentResponseDTO tempAttach = attachmentsDAO.getAttachment(tempRequest);
        return tempAttach;
    }

    public SerialReworkScrapResponseDTO getSerialDestroyedOrScrap(SerialReworkScrapRequestDTO requestDTO) {
        SerialReworkScrapResponseDTO responseDTO = new SerialReworkScrapResponseDTO();
        setReworkAndScrappedResponse(requestDTO, responseDTO);
        return responseDTO;
    }

    public OpenNcSnListResponseDTO getOpenNcSerialNumbers(OpenNcSnListRequestDTO req) {
        OpenNcSnListResponseDTO response = new OpenNcSnListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<String> openNcList = shopFloorDAO.checkOpenNcPerSerialList(businessUnitList, req.getSerialNumbers(), req.getWorkOrder());
        response.setOpenNcList(openNcList);
        return response;
    }

    public void setReworkAndScrappedResponse(SerialReworkScrapRequestDTO requestDTO, SerialReworkScrapResponseDTO responseDTO) {
        if(isNull(requestDTO)) {
            throw new IllegalArgumentException(objToString(requestDTO, SerialReworkScrapRequestDTO.class));
        }
        if(isNull(responseDTO)) {
            throw new IllegalArgumentException(objToString(responseDTO, SerialReworkScrapResponseDTO.class));
        }

        SnSetupDTO snSetup = snSetupDAO.getSnSetup(requestDTO.getBusinessUnit());
//        boolean rework = false;

        List<String> serialNumbers = new ArrayList<>();
        for(String serialNum : requestDTO.getSerialNums()) {
            boolean scrapped = false;
            boolean destroyed = false;
            boolean acceptedOrNotUsed = true;
//            if(!rework){
//                rework = serialReworkOrScrapDAO.getSerialIsRework(requestDTO.getOperation(), requestDTO.getBusinessUnit(), requestDTO.getPartNumber(), serialNum, requestDTO.getStepOrder(), requestDTO.getStepOrderSub());
//                responseDTO.setRework(rework);
//            } 
            if(!scrapped) {
                scrapped = serialReworkOrScrapDAO.getSerialIsScrapped(snSetup.getDfltScrapOpCode(), requestDTO.getBusinessUnit(), requestDTO.getPartNumber(), serialNum, snSetup.getSnUniqueOrSnPn());
                if(!scrapped) {
                    scrapped = riTransactDAO.isRIHasScrappedSerialNumber(requestDTO.getBusinessUnit(), serialNum, requestDTO.getPartNumber(), snSetup.getSnUniqueOrSnPn());
                }
                if(!scrapped) {
                    scrapped = ipTransactDAO.isIPHasDestroyedSerialNumber(requestDTO.getBusinessUnit(), serialNum, requestDTO.getPartNumber(), snSetup.getSnUniqueOrSnPn());
                }
//                responseDTO.setScrapped(scrapped);
            }
            if(!destroyed) {
                destroyed = riTransactDAO.isRIHasDestroyedSerialNumber(requestDTO.getBusinessUnit(), serialNum, requestDTO.getPartNumber(), snSetup.getSnUniqueOrSnPn());
                if(!destroyed) {
                    destroyed = ipTransactDAO.isIPHasDestroyedSerialNumber(requestDTO.getBusinessUnit(), serialNum, requestDTO.getPartNumber(), snSetup.getSnUniqueOrSnPn());
                }
//                responseDTO.setDestroyed(destroyed);
            }

            if(acceptedOrNotUsed) {
                acceptedOrNotUsed = riTransactDAO.isRIHasReturnedAndAcceptedSerialNumber(requestDTO.getBusinessUnit(), serialNum, requestDTO.getPartNumber(), snSetup.getSnUniqueOrSnPn());
            }

            if(scrapped || destroyed || !acceptedOrNotUsed) {
                serialNumbers.add(serialNum);
            }
        }
        responseDTO.setSerialNumberList(serialNumbers);
    }

    public ComponentRefDesFromBOMResponseDTO getComponentRefDesFromBOM(ComponentRefDesFromBOMRequestDTO requestDTO) {
        if(isNull(requestDTO)) {
            throw new IllegalArgumentException(objToString(requestDTO, ComponentRefDesFromBOMRequestDTO.class));
        }
        List<String> list = new ArrayList<>();
        ComponentRefDesFromBOMResponseDTO response = new ComponentRefDesFromBOMResponseDTO();
        list = getRefDesigList(requestDTO.getPartNumber(), requestDTO.getComponent(), requestDTO.getBusinessUnit(), list);
        if(list != null) {
            for(String refDesignator : list) {
                SnRefDesignatorDTO dto = new SnRefDesignatorDTO();
                dto.setLlPartNumber(requestDTO.getPartNumber());
                dto.setLlRefDesignator(refDesignator);
                response.getSnRefDesignators().add(dto);
            }
        }
        return response;
    }

    public List<String> getRefDesigList(String partNumber, String component, String businessUnit, List<String> refDesigArray) {
        List<SnRefDesignatorDTO> result = testInspectDAO.getRefDesignatorList(partNumber, businessUnit);
        if(isNull(refDesigArray)) {
            throw new IllegalArgumentException(objToString(refDesigArray, List.class));
        }
        // Add all new unique Ref Designator for this level
        for(SnRefDesignatorDTO record : result) {
            if(record != null
                    && record.getLlPartNumber().equals(component)
                    && record.getLlRefDesignator() != null
                    && (!"".equals(record.getLlRefDesignator()))
                    && (!refDesigArray.contains(record.getLlRefDesignator()))) {
                refDesigArray.add(record.getLlRefDesignator());
            }
        }
        // now recurse for this level, looking for more Ref Designators
        for(SnRefDesignatorDTO record : result) {
            if(!record.getLlPartNumber().equals(partNumber)) {
                refDesigArray = getRefDesigList(record.getLlPartNumber(), component, businessUnit, refDesigArray);
            }
        }
        return refDesigArray;
    }

    public ComponentPartFromBOMResponseDTO getComponentPartFromBOM(ComponentPartFromBOMRequestDTO request) {
        if(isNull(request)) {
            throw new IllegalArgumentException(objToString(request, ComponentPartFromBOMRequestDTO.class));
        }
        ComponentPartFromBOMResponseDTO response = new ComponentPartFromBOMResponseDTO();
        if("".compareTo(request.getPartRev()) == 0) {
            request.setPartRev(testInspectDAO.getWOPartRev(request.getSerialnum(), request.getPartNumber(), request.getBusinessUnit()));
        }
        response.setComponentParts(testInspectDAO.getSnBomLowerComponents(request.getPartNumber(), request.getBusinessUnit(), request.getPartRev(), request.getRefDesignator()));
        return response;
    }

    public SupplierFromReceiverResponseDTO getSupplierFromReceiver(SupplierFromReceiverRequestDTO requestDTO) {
        if(isNull(requestDTO)) {
            throw new IllegalArgumentException(objToString(requestDTO, SupplierFromReceiverRequestDTO.class));
        }
        SupplierFromReceiverResponseDTO response = new SupplierFromReceiverResponseDTO();
        SupplierSiteDTO resultDTO = testInspectDAO.getSupplierFromReceiver(requestDTO.getSerialnum(), requestDTO.getPartNumber(), requestDTO.getBusinessUnit());
        if(resultDTO != null) {
            response.setSupplier(resultDTO.getSupplier());
            response.setSiteCode(resultDTO.getSiteCode());
        }
        return response;
    }

    private OperationCustomPopup getOperationCustomPopup(String operationCode, String businessUnit) {
        GOperationCustomPopup gOperationCustomPopup = operationCustomPopupDAO.getOperationCustomPopup(operationCode, businessUnit);
        OperationCustomPopup operationCustomPopup = new OperationCustomPopup();
        if(isNull(gOperationCustomPopup)) {
            throw new IllegalArgumentException(objToString(gOperationCustomPopup, GOperationCustomPopup.class));
        }
        operationCustomPopup.setEnablePopup(gOperationCustomPopup.getEnablePopup());
        operationCustomPopup.setPopupDescription(gOperationCustomPopup.getPopupDescription());
        operationCustomPopup.setRevision(gOperationCustomPopup.getRevision());

        List<OperationCustomPopupField> numFields = new ArrayList<>();
        numFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableNumField1(), gOperationCustomPopup.getLabelNumField1(), 1));
        numFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableNumField2(), gOperationCustomPopup.getLabelNumField2(), 2));
        numFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableNumField3(), gOperationCustomPopup.getLabelNumField3(), 3));
        numFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableNumField4(), gOperationCustomPopup.getLabelNumField4(), 4));
        numFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableNumField5(), gOperationCustomPopup.getLabelNumField5(), 5));
        numFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableNumField6(), gOperationCustomPopup.getLabelNumField6(), 6));
        numFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableNumField7(), gOperationCustomPopup.getLabelNumField7(), 7));
        numFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableNumField8(), gOperationCustomPopup.getLabelNumField8(), 8));
        numFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableNumField9(), gOperationCustomPopup.getLabelNumField9(), 9));
        numFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableNumField10(), gOperationCustomPopup.getLabelNumField10(), 10));
        operationCustomPopup.setNumericFields(numFields);

        List<OperationCustomPopupField> textFields = new ArrayList<>();
        textFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableTextField1(), gOperationCustomPopup.getLabelTextField1(), 1));
        textFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableTextField2(), gOperationCustomPopup.getLabelTextField2(), 2));
        textFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableTextField3(), gOperationCustomPopup.getLabelTextField3(), 3));
        textFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableTextField4(), gOperationCustomPopup.getLabelTextField4(), 4));
        textFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableTextField5(), gOperationCustomPopup.getLabelTextField5(), 5));
        textFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableTextField6(), gOperationCustomPopup.getLabelTextField6(), 6));
        textFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableTextField7(), gOperationCustomPopup.getLabelTextField7(), 7));
        textFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableTextField8(), gOperationCustomPopup.getLabelTextField8(), 8));
        textFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableTextField9(), gOperationCustomPopup.getLabelTextField9(), 9));
        textFields.add(new OperationCustomPopupField(gOperationCustomPopup.getEnableTextField10(), gOperationCustomPopup.getLabelTextField10(), 10));
        operationCustomPopup.setTextFields(textFields);

        return operationCustomPopup;
    }

    public SerialReworkResponseDTO getReworkResponse(SerialReworkRequestDTO request) {
        SerialReworkResponseDTO response = new SerialReworkResponseDTO();
        List<String> serialNums = request.getSerialNums();
        boolean alreadyInspectedSerial = false, notInspectedSerial = false;
        Boolean rework;
        for(String serial : serialNums) {
            rework = serialReworkOrScrapDAO.getSerialIsRework(request.getOperation(), request.getBusinessUnit(), request.getPartNumber(), serial, request.getStepOrder(), request.getStepOrderSub(), false);
            if(rework) {
                alreadyInspectedSerial = true;
            } else {
                notInspectedSerial = true;
            }
            if (alreadyInspectedSerial && notInspectedSerial) {
                break;
            }
        }
        rework = alreadyInspectedSerial && notInspectedSerial ? null : alreadyInspectedSerial ? true : false;
        response.setRework(rework);
        return response;
    }

    public SerialScrapResponseDTO getScrappedResponse(SerialScrapRequestDTO request) {
        SerialScrapResponseDTO response = new SerialScrapResponseDTO();
        List<String> serialNums = request.getSerialNums();
        List<String> scrappedSerials = new ArrayList();
        SnSetupDTO snSetup = snSetupDAO.getSnSetup(request.getBusinessUnit());

        response.setScrapped(false);
        for(String serial : serialNums) {
            Boolean scrapped = serialReworkOrScrapDAO.getSerialIsScrapped(snSetup.getDfltScrapOpCode(), request.getBusinessUnit(), request.getPartNumber(), serial, snSetup.getSnUniqueOrSnPn());
            if(scrapped) {
                response.setScrapped(true);
                scrappedSerials.add(serial);
            }
        }
        response.setSerialNums(scrappedSerials);
        return response;
    }

    public SnPwAdminResponseDTO getPwAdmin() throws Exception {
        SnPwadmin pwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), SnPwadmin.class);
        SnPwAdminResponseDTO response = new SnPwAdminResponseDTO();
        response.setSnPwadmin(pwadmin);
        return response;
    }

    public ViewDpmResultsQueryResponseDTO getViewDpmResultsQueryResult(ViewDPMResultsQueryRequestDTO request) throws Exception {
        ViewDpmResultsQueryResponseDTO response = null;
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GBusinessUnit gBuObj = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        response = gDpmResultsDAO.getDpmResultList(buList, request.getPartNumber(), request.getPartGrp(), request.getOperationCode(), request.getOpportunities(), request.getDefects(), request.getOnePointDpm(), request.getThreePointDpm(), request.getDateCalculatedFrom(), request.getDateCalculatedTo(), request.getAppliesToAll(), request.getAppliesToIp(), request.getAppliesToSn(), gBuObj.getActivateProjAccs(), userInfo.getLoginId(), request.getBusinessUnit(), maxplus);
        List<ViewDpmResultsResponse> viewDpmResultsList = new ArrayList<>();
        if(response != null && response.getViewDpmResultsList() != null) {
            if (max > 0 && response.getViewDpmResultsList().size() > max) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            }
            for(ViewDpmResultsResponse record : response.getViewDpmResultsList()) {
                if(!exportLicenseSvc.exportRestricted(record.getPartNumber(), "", Boolean.TRUE)) { // DDD: After talking to NJP, no need to pass record.getCountryCode()
                    viewDpmResultsList.add(record);
                }
            }
            if (max > 0 && viewDpmResultsList.size() > max) {
                viewDpmResultsList.subList(max, viewDpmResultsList.size()).clear();
            }
            response.setViewDpmResultsList(viewDpmResultsList);
        }
        return response;
    }

    public SnParamsHistListResponseDTO getSnParamsHistoryList() {
        SnParamsHistListResponseDTO response = new SnParamsHistListResponseDTO();
        List<SnSetupDTO> snSetupList = snSetupDAO.getSnSetupHistoryList(userInfo.getBusinessUnit());
        if(!snSetupList.isEmpty()) {
            snSetupList.get(0).setIsActive("T");
        }
        response.setSnSetupList(snSetupList);
        return response;
    }

    @Transactional
    public UpdateSnSetupRequestDTO updateSnSetup(UpdateSnSetupRequestDTO request) throws InvalidParameterException, IOException, Exception {
        UpdateSnSetupRequestDTO response = new UpdateSnSetupRequestDTO();

        Session session = sessionFactory.getCurrentSession();

        SnSetupDTO reqSnSetup = request.getSnSetupRecord();

        SnSetupDTO snSetupFromDb = null;
        boolean isUpdated = false;
        long snsetupSn = 0;
        if(isNull(snSetupFromDb) && reqSnSetup.getSnsetupSn() == 0 ){
            isUpdated = true;
        }
        else{
            snSetupFromDb = snSetupDAO.getSnSetup(session, request.getBusinessUnit());
            String[] excludedProperties = {"isCommentRevised", "commentsText", "isActive", "snSetupPk", "snsetupSn"};

            isUpdated = (PropertyHelper.isModified(snSetupFromDb, reqSnSetup, false, excludedProperties)
                || ("T".equalsIgnoreCase(reqSnSetup.getIsCommentRevised())) || "T".equals(request.getUiConfigChanges()));
            snsetupSn = snSetupFromDb.getSnsetupSn();
        }
        if(isUpdated) {
            String validationFailMessage = validateOperationCodes(request);
            if(!isNullorEmpty(validationFailMessage)) {
                response.setMessage(validationFailMessage);
                return response;
            }

            if("T".equalsIgnoreCase(reqSnSetup.getIsCommentRevised())) {
                long mtsn = memosDAO.updateMemo(session, "SN", reqSnSetup.getCommentsText(), reqSnSetup.getBusinessUnit(), isNull(reqSnSetup.getCommentsMtsn()) ? 0 : reqSnSetup.getCommentsMtsn());
                reqSnSetup.setCommentsMtsn(mtsn);
                //potentiallyUpdatedSnSetup.setCommentsMtsn(memoService.saveMemoHtml("SN", reqSnSetup.getBusinessUnit(), reqSnSetup.getCommentsText(), reqSnSetup.getCommentsMtsn()));
            }

            processScrapData(reqSnSetup.getDfltScrapOpCode(), reqSnSetup.getBusinessUnit(), response);
            if(!isNullorEmpty(response.getMessage())) {
                return response;
            }
            reqSnSetup.setRevisedBy(userInfo.getLoginId());
            reqSnSetup.setRevisionDate(dateUtils.getCurrentUTCDate());
            reqSnSetup.setSnsetupSn(snsetupSn + 1);
            snSetupDAO.saveSnSetup(session, reqSnSetup);
            response.setSnSetupRecord(reqSnSetup);
        }
        return response;
    }

    private String validateOperationCodes(UpdateSnSetupRequestDTO request) throws Exception {
        String errors = "";
        Map<String,Boolean> duplicateExistsMap = new HashMap<>();
        if(!isNullorEmpty(request.getSnSetupRecord().getDfltLabelOpCode())) {
            OperationCodeResponseDTO assignmentCode = operationCodeService.getOperationCode(request.getSnSetupRecord().getDfltLabelOpCode(), request.getBusinessUnit());
            if(!isNullorEmpty(assignmentCode.getMessage())) {
                errors = errors.concat("ENTER_VALID_OPERATION_CODE_FOR_ASSIGNMENT");
            }
            duplicateExistsMap.put(request.getSnSetupRecord().getDfltLabelOpCode(), true);
        } else {
            errors = errors.concat("ENTER_OPERATION_CODE_FOR_ASSIGNMENT");
        }

        if(!isNullorEmpty(request.getSnSetupRecord().getDfltReAsgnOpcde())) {
            OperationCodeResponseDTO reassignmentCode = operationCodeService.getOperationCode(request.getSnSetupRecord().getDfltReAsgnOpcde(), request.getBusinessUnit());
            if(!isNullorEmpty(reassignmentCode.getMessage())) {
                if(errors.length() > 0) {
                    errors = errors.concat(",");
                }
                errors = errors.concat("ENTER_VALID_OPERATION_CODE_FOR_REASSIGNMENT");
            }
            errors = checkDuplicateOpCodeExists(errors, duplicateExistsMap, request.getSnSetupRecord().getDfltReAsgnOpcde());
            duplicateExistsMap.put(request.getSnSetupRecord().getDfltReAsgnOpcde(), true);
        } else {
            if(errors.length() > 0) {
                errors = errors.concat(",");
            }
            errors = errors.concat("ENTER_OPERATION_CODE_FOR_REASSIGNMENT");
        }

        if(!isNullorEmpty(request.getSnSetupRecord().getDfltUnAsgnOpcde())) {
            OperationCodeResponseDTO unassignmentCode = operationCodeService.getOperationCode(request.getSnSetupRecord().getDfltUnAsgnOpcde(), request.getBusinessUnit());
            if(!isNullorEmpty(unassignmentCode.getMessage())) {
                if(errors.length() > 0) {
                    errors = errors.concat(",");
                }
                errors = errors.concat("ENTER_VALID_OPERATION_CODE_FOR_UNASSIGNMENT");
            }
            errors = checkDuplicateOpCodeExists(errors, duplicateExistsMap, request.getSnSetupRecord().getDfltUnAsgnOpcde());
            duplicateExistsMap.put(request.getSnSetupRecord().getDfltUnAsgnOpcde(), true);
        } else {
            if(errors.length() > 0) {
                errors = errors.concat(",");
            }
            errors = errors.concat("ENTER_OPERATION_CODE_FOR_UNASSIGNMENT");
        }

        if(!isNullorEmpty(request.getSnSetupRecord().getDfltScrapOpCode())) {
            OperationCodeResponseDTO scrapCode = operationCodeService.getOperationCode(request.getSnSetupRecord().getDfltScrapOpCode(), request.getBusinessUnit());
            if(!isNullorEmpty(scrapCode.getMessage())) {
                if(errors.length() > 0) {
                    errors = errors.concat(",");
                }
                errors = errors.concat("ENTER_VALID_OPERATION_CODE_FOR_SCRAP");
            }
            errors = checkDuplicateOpCodeExists(errors, duplicateExistsMap, request.getSnSetupRecord().getDfltScrapOpCode());
            duplicateExistsMap.put(request.getSnSetupRecord().getDfltScrapOpCode(), true);
        } else {
            if(errors.length() > 0) {
                errors = errors.concat(",");
            }
            errors = errors.concat("ENTER_OP_CODE_FOR_SCRAP");
        }

        if (!isNullorEmpty(request.getSnSetupRecord().getDefaultOpcodeConfig())) {
            OperationCodeResponseDTO defaultOpcodeConfig = operationCodeService.getOperationCode(
                    request.getSnSetupRecord().getDefaultOpcodeConfig(), request.getBusinessUnit());
            if (!isNullorEmpty(defaultOpcodeConfig.getMessage())) {
                if (!isNullorEmpty(errors)) {
                    errors = errors.concat(",");
                }
                errors = errors.concat("ENTER_VALID_OPERATION_CODE_FOR_CONFIG");
            }
        }

        return errors;
    }

    private void processScrapData(String dfltScrapOpCode, String businessUnit, UpdateSnSetupRequestDTO response) {
        List<String> buList = new ArrayList<>();
        buList = businessUnitService.getBusinessUnitList(businessUnit);
        GOperation operationCodeWithExtension = operationDAO.getOperation(dfltScrapOpCode, buList);
        if(isNull(operationCodeWithExtension)) {
            response.setMessage("ENTER_VALID_SCRAP");
            return;
        }
        if("T".equals(operationCodeWithExtension.getAppliesToTc())) {
            return;
        }
        operationCodeWithExtension.setRevision(operationCodeWithExtension.getRevision() + 1L);
        operationCodeWithExtension.setAppliesToTc("T");
        operationCodeWithExtension.setWhoModified(userInfo.getLoginId());
        operationCodeWithExtension.setDateModified(dateUtils.getCurrentUTCDate());
        operationDAO.saveOrUpdateOperationCode(operationCodeWithExtension, false);
    }

    public SnProcReportTypeListDTO getSnRptTypeList() {
        SnProcReportTypeListDTO response = new SnProcReportTypeListDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        List<SnDevHistRpt> snRptTypeList = snDevHistRptDAO.getSnProcessReportTypeList(businessUnits);
        response.setReportTypeList(snRptTypeList);
        return response;
    }

    public SnProcReportTypeSaveUpdateDeleteRequestDTO saveUpdateDeleteSnProcRptType(SnProcReportTypeSaveUpdateDeleteRequestDTO request) throws Exception {
        SnDevHistRpt requestData = request.getSnProcRptRec();
        SnDevHistRpt snDevHistRptRec = null;
        long snDevHistRptPk = 0;
        if(request.isIsDeleting()) {
            snDevHistRptRec = snDevHistRptDAO.getSnProcessRptType(requestData.getSnRptType(), requestData.getBusinessUnit());
            snDevHistRptDAO.deleteSnProcessRptType(snDevHistRptRec);
        } else if(request.isIsUpdating()) {
            snDevHistRptRec = snDevHistRptDAO.getSnProcessRptType(requestData.getSnRptType(), requestData.getBusinessUnit());
            if(!isNull(snDevHistRptRec)) {
                snDevHistRptPk = snDevHistRptRec.getSnDevHistRptPk();
            } else {
                request.setMessage("SN_REPORT_TYPE_NOT_FOUND");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
        } else if(request.isIsCreating()) {
            snDevHistRptRec = snDevHistRptDAO.getSnProcessRptType(requestData.getSnRptType(), requestData.getBusinessUnit());
            if(!isNull(snDevHistRptRec)) {
                request.setMessage("DUPLICATE_SN_RPT_TYPE_EXIST");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                request.setSnProcRptRec(snDevHistRptRec);
                return request;
            }
            snDevHistRptRec = new SnDevHistRpt();
        }

        if(snDevHistRptRec != null && isNullorEmpty(request.getMessage()) && !request.isIsDeleting()) {
            // TODO: Validate the data based on requirements

            if(snDevHistRptPk != 0) {
                snDevHistRptRec.setSnDevHistRptPk(snDevHistRptPk);
            }

            String[] excluded = {"snDevHistRptPk", "bodyText", "isTextRevised"};
            if(request.isIsCreating()) {
                BeanUtils.copyProperties(requestData, snDevHistRptRec, excluded);
                if(!isNull(requestData.getIsTextRevised()) && "T".equals(requestData.getIsTextRevised())) {
                    long instMtsn = memoService.saveMemoHtml("SN", requestData.getBusinessUnit(), requestData.getBodyText(), requestData.getPageFooterMtsn());
                    snDevHistRptRec.setPageFooterMtsn(instMtsn);
                }
                snDevHistRptDAO.saveOrUpdateSnProcRptType(snDevHistRptRec, true);
            } else if(request.isIsUpdating()) {
                String[] excludedProperties = {"snDevHistRptPk", "bodyText", "isTextRevised"};
                boolean canSave = (PropertyHelper.isModified(snDevHistRptRec, requestData, false, excludedProperties)
                        || ("T".equalsIgnoreCase(requestData.getIsTextRevised())));
                if(canSave) {
                    BeanUtils.copyProperties(requestData, snDevHistRptRec, excluded);
                    if(!isNull(requestData.getIsTextRevised()) && "T".equals(requestData.getIsTextRevised())) {
                        long instMtsn = memoService.saveMemoHtml("SN", requestData.getBusinessUnit(), requestData.getBodyText(), requestData.getPageFooterMtsn());
                        snDevHistRptRec.setPageFooterMtsn(instMtsn);
                    }
                    snDevHistRptDAO.saveOrUpdateSnProcRptType(snDevHistRptRec, false);
                } else {
                    request.setMessage("NO_CHANGES_MADE");
                    request.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
            }
            snDevHistRptRec.setIsTextRevised("F");
            request.setSnProcRptRec(snDevHistRptRec);
        }
        return request;
    }

    public TraceElementStatusQueryResponseDTO getTraceElementStatusQueryResult(TraceElementStatusQueryRequestDTO request) throws Exception {
        TraceElementStatusQueryResponseDTO response = null;
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GBusinessUnit gBuObj = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        response = snProcDAO.getTraceElementStatusQueryResult(request.getSerialNumber(), request.getHeatCode(), request.getDateCode(), request.getLotCode(), request.getTraceCode(), request.getPartNumber(), request.getPartRevision(), request.getWorkOrder(), request.getLastOperation(), request.getStepOrder(), request.getSubStepOrder(), request.getInsp(), request.getManuf(), request.getOsp(), request.getNextOpStepOrder(), request.getNextOpSubStepOrder(), request.getPassOrFail(), request.getNextOperation(), request.getFactoryCode(), request.getLocationCode(), request.getOperator(), request.getWorkCenter(), request.getDateOfOperationFrom(), request.getDateOfOperationTo(),
                request.getEngineering(), request.getManufacturing(), request.getPhatom(), request.getPriority(), request.getWorkOrderStatus(), request.getProject(), request.getRouteTempUsed(), request.getRouteTempRev(), request.getPlanner(), request.getDateReleasedFrom(), request.getDateReleasedTo(), request.getDateCompSchedFrom(), request.getDateCompSchedTo(), request.getBusinessUnit(), businessUnitList, gBuObj.getActivateProjAccs(), userInfo.getLoginId(), request.getNextWorkCenter());
        if(response != null && response.getTraceElementStatusList() != null) {
            List<TraceElementQueryResponseObj> traceElementStatusListTemp = response.getTraceElementStatusList();
            List<TraceElementQueryResponseObj> traceElementStatusList = new ArrayList<>();
            for(TraceElementQueryResponseObj traceElementQueryResponseObj : traceElementStatusListTemp) {
                if(!exportLicenseSvc.exportRestricted(traceElementQueryResponseObj.getPartNumber(), "", Boolean.TRUE)) {
                    traceElementStatusList.add(traceElementQueryResponseObj);
                }
            }
            response.setTraceElementStatusList(traceElementStatusList);
        }
        return response;
    }

    public GetTraceStatusInternCustSnRelHistResponseDTO getSnTransCurrHistList(GetTraceStatusInternCustSnRelHistRequestDTO request) throws Exception {
        GetTraceStatusInternCustSnRelHistResponseDTO response = new GetTraceStatusInternCustSnRelHistResponseDTO();
        List<SnTransCurrAudit> listRecords = snProcDAO.getSnTransCurrHistory(request.getSnsn(), request.getBusinessUnit());
        response.setSnTransCurrAuditList(listRecords);
        return response;
    }

    public TraceElementStatusUpdateDeleteRequestDTO updateDelTraceElementStatusRecord(TraceElementStatusUpdateDeleteRequestDTO request) throws Exception {
        TraceElementStatusUpdateDeleteRequestDTO response = new TraceElementStatusUpdateDeleteRequestDTO();
        SnTransCurr requestData = request.getSnTransCurr();
        SnTransCurr snTransCurrRec = null;
        boolean canSave = true;
        long snTransCurrPk = 0;
        if(request.isIsDeleting()) {
            snTransCurrRec = snProcDAO.getSnTransCurrRec(requestData.getBusinessUnit(), requestData.getSnsn());
            snProcDAO.deleteSnTransCurrRecord(snTransCurrRec);
        } else {
            snTransCurrRec = snProcDAO.getSnTransCurrRec(requestData.getBusinessUnit(), requestData.getSnsn());
            if(!isNull(snTransCurrRec)) {
                snTransCurrPk = snTransCurrRec.getSnTransCurrPk();
            } else {
                if(request.isIsUpdating()) {
                    response.setMessage("SN_TRANS_CURR_NOT_FOUND");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }
        }

        if(isNullorEmpty(request.getMessage()) && !request.isIsDeleting()) {

            if(snTransCurrRec != null && snTransCurrPk != 0) {
                snTransCurrRec.setSnTransCurrPk(snTransCurrPk);
            }

            String[] excluded = {"snTransCurrPk"};
            if(request.isIsUpdating()) {
                String[] excludedProperties = {"snTransCurrPk"};
                canSave = (PropertyHelper.isModified(snTransCurrRec, requestData, false, excludedProperties));
                if(!canSave) {
                    response.setMessage("NO_CHANGES_MADE");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
            } else {
                snTransCurrRec = snProcDAO.getSnTranCurrRecord(requestData.getPartNumber(), requestData.getSerialnum(), requestData.getBusinessUnit());
                if(isNull(snTransCurrRec)) {
                    snTransCurrRec = new SnTransCurr();
                } else {
                    response.setMessage("PLEASE_ENTER_A_VALID_SERIAL_NUMBER_PART_NUMBER_COMBINATION_BEFORE_CONTINUING");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }

            if(canSave) {
                BeanUtils.copyProperties(requestData, snTransCurrRec, excluded);
                snProcDAO.saveSnTransCurr(snTransCurrRec, null, userInfo.getLoginId());
            }
            response.setSnTransCurr(snTransCurrRec);
        }
        return response;
    }

    public InternalCustSerialNumRelQueryResultListResponseDTO getInternalCustSerialNumRelQueryResult(InternalCustSerialNumRelQueryRequestDTO request) throws Exception {
        if(!isNull(userInfo.getRestrictCustomer())) {
            request.setCustomer(userInfo.getRestrictCustomer());
        }
        InternalCustSerialNumRelQueryResultListResponseDTO response = null;
        GBusinessUnit gBuObj = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        response = gSerialAssignDAO.getInternalCustSerialNumRelQueryResult(businessUnitList, request.getBusinessUnit(), request.getOperator(), request.getInternalSerialNumber(), request.getAssignRevision(), request.getPartNumber(), request.getEndUsePartModelNumber(), request.getWorkOrder(), request.getCustomerSerialNumber(), request.getSalesOrderNumber(), request.getDateOfOperationFrom(), request.getDateOfOperationTo(), request.getAssetIdentifier(), request.getAssetNumber(), request.getProject(), request.getContract(), request.getContractLine(), request.getCustomer(), request.getLastOperation(), request.getLocationCode(), gBuObj.getActivateProjAccs(), userInfo.getLoginId(), maxplus);
        if(response != null && response.getInternalCustSnRelList() != null) {
            List<InternalCustSerialNumRelQueryResponseObj> internalCustSnRelListTemp = response.getInternalCustSnRelList();
            if (max > 0 && internalCustSnRelListTemp.size() > max) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            }

            List<InternalCustSerialNumRelQueryResponseObj> internalCustSnRelList = new ArrayList<>();
            for(InternalCustSerialNumRelQueryResponseObj internalCustSnRelObj : internalCustSnRelListTemp) {
                if(!exportLicenseSvc.exportRestricted(internalCustSnRelObj.getPartNumber(), "", Boolean.TRUE)) {
                    internalCustSnRelList.add(internalCustSnRelObj);
                }
            }
            if (max > 0 && internalCustSnRelList.size() > max) {
                internalCustSnRelList.subList(max, internalCustSnRelList.size()).clear();
            }
            response.setInternalCustSnRelList(internalCustSnRelList);
        }
        return response;
    }

    public GetTraceStatusInternCustSnRelHistResponseDTO getGSerialAssignHist(GetTraceStatusInternCustSnRelHistRequestDTO request) throws Exception {
        GetTraceStatusInternCustSnRelHistResponseDTO response = new GetTraceStatusInternCustSnRelHistResponseDTO();
        SnPwadmin pwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), request.getBusinessUnit(), SnPwadmin.class);
        List<GSerialAssignAudit> listRecords = gSerialAssignDAO.getGSerialAssignHistory(request.getSerialnum(), request.getPartNumber(), request.getBusinessUnit());
        response.setgSerialAssignAuditList(listRecords);
        return response;
    }

    public InternalCustSerialNumRelUpdateRequestDTO updateGSerialAssignRecord(InternalCustSerialNumRelUpdateRequestDTO request) throws Exception {
        InternalCustSerialNumRelUpdateRequestDTO response = new InternalCustSerialNumRelUpdateRequestDTO();
        GSerialAssign requestData = request.getgSerialAssignRecord();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GSerialAssign gSerialAssignRec = null;
        long gSerialAssignPk = 0;
        if(request.isIsDeleting() && "SN_ASSIGNMENTS".equals(request.getFromScreen())) {
            gSerialAssignRec = gSerialAssignDAO.getGSerialAssignRecordByPk(requestData.getGSerialAssignPk());
            gSerialAssignDAO.deleteGSerialAssign(gSerialAssignRec);
        } else if(request.isIsCreating() && "SN_ASSIGNMENTS".equals(request.getFromScreen())) {
            gSerialAssignRec = gSerialAssignDAO.getGSerialAssignRecord(requestData.getSerialnum(), requestData.getPartNumber(), requestData.getBusinessUnit());
            if(!isNull(gSerialAssignRec)) {
                response.setMessage("DUPLICATE_SERIAL_P");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            } else {
                if(requestData.getSerialnum() == "" || requestData.getSerialnum() == null) {
                    response.setMessage("PLEASE_SERIALNUM");
                    return response;
                }
                SnSetupDTO snSetup = snSetupDAO.getSnSetup(request.getBusinessUnit());
                List <String> duplicateSerials = gSerialAssignDAO.checkForDuplicateSerials(Collections.singletonList(requestData.getSerialnum()),
                        snSetup.getSnUniqueOrSnPn(), requestData.getPartNumber(), requestData.getBusinessUnit());
                if(duplicateSerials != null && duplicateSerials.size() > 0) {
                    response.setMessage("DUPLICATE_SN_EXIST");
                    return response;
                }
                GItemMaster itemMaster = itemDAO.getItemMaster(requestData.getPartNumber(), businessUnitList);
                if(itemMaster == null) {
                    response.setMessage("INVALID_PN");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                } else {
                    requestData.setModelNumber(itemMaster.getModelNumber());
                    requestData.setItemType(itemMaster.getItemType());
                }

                GWorkOrders wo = workOrderDAO.getGWorkOrder(requestData.getWorkOrder(), businessUnitList);
                if(wo == null) {
                    response.setMessage("INVALID_WO");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }

            }
            gSerialAssignRec = new GSerialAssign();
        } else if(request.isIsUpdating()) {
            gSerialAssignRec = gSerialAssignDAO.getGSerialAssignRecordByPk(requestData.getGSerialAssignPk());
            if(!isNull(gSerialAssignRec)) {
                gSerialAssignPk = gSerialAssignRec.getGSerialAssignPk();
            } else {
                response.setMessage("G_SERIAL_ASSIGN_REC_NOT_FOUND");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }

        if(gSerialAssignRec != null && isNullorEmpty(request.getMessage()) && !request.isIsDeleting()) {

            if(gSerialAssignPk != 0) {
                gSerialAssignRec.setGSerialAssignPk(gSerialAssignPk);
            }

            String[] excluded = {"GSerialAssignPk", "commentsText", "dateModified"};
            if(request.isIsCreating() && "SN_ASSIGNMENTS".equals(request.getFromScreen())) {
                BeanUtils.copyProperties(requestData, gSerialAssignRec, excluded);
                if("T".equalsIgnoreCase(requestData.getIsCustSnTextRevised())) {
                    gSerialAssignRec.setCustSnMtsn(memoService.saveMemoHtml("G", gSerialAssignRec.getBusinessUnit(), requestData.getCommentsText(), gSerialAssignRec.getCustSnMtsn()));
                }
                gSerialAssignRec.setGSerialAssignPk(gSerialAssignPk);
                gSerialAssignRec.setDateModified(dateUtils.getCurrentUTCDate());
                gSerialAssignRec.setWhoModified(userInfo.getLoginId());
                gSerialAssignRec.setRevision(1);
                gSerialAssignRec.setFromHost("F");
                gSerialAssignDAO.updateGSerialAssign(gSerialAssignRec);
                gSerialAssignRec.setIsCustSnTextRevised("F");
                gSerialAssignRec.setIsCustSnAttachmentRevised("F");
            }
            if(request.isIsUpdating()) {
                String[] excludedProperties = {"GSerialAssignPk", "commentsText", "dateModified"};
                boolean canSave = (PropertyHelper.isModified(gSerialAssignRec, requestData, false, excludedProperties) || "T".equalsIgnoreCase(requestData.getIsCustSnTextRevised()));
                if(canSave) {
                    BeanUtils.copyProperties(requestData, gSerialAssignRec, excluded);
                    if("T".equalsIgnoreCase(requestData.getIsCustSnTextRevised())) {
                        gSerialAssignRec.setCustSnMtsn(memoService.saveMemoHtml("G", gSerialAssignRec.getBusinessUnit(), requestData.getCommentsText(), gSerialAssignRec.getCustSnMtsn()));
                    }
                    gSerialAssignRec.setGSerialAssignPk(gSerialAssignPk);
                    gSerialAssignRec.setDateModified(dateUtils.getCurrentUTCDate());
                    gSerialAssignRec.setWhoModified(userInfo.getLoginId());
                    gSerialAssignRec.setRevision(gSerialAssignRec.getRevision() + 1);
                    gSerialAssignDAO.updateGSerialAssign(gSerialAssignRec);
                    gSerialAssignRec.setIsCustSnTextRevised("F");
                    gSerialAssignRec.setIsCustSnAttachmentRevised("F");
                } else {
                    response.setMessage("NO_CHANGES_MADE");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                }
            }
            response.setgSerialAssignRecord(gSerialAssignRec);
        }
        return response;
    }

    public TraceElemTransactionsQueryResponseDTO getTraceElementTransactionsQueryResult(TraceElemTransactionsQueryRequestDTO request) throws Exception {
        TraceElemTransactionsQueryResponseDTO response = null;
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GBusinessUnit gBuObj = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        response = gSerialAssignDAO.getTraceElemTransactionsQueryResult(request.getBusinessUnit(), businessUnitList, request.getSerialNumber(), request.getDateCode(), request.getLotCode(), request.getHeatCode(), request.getTraceCode(), request.getPartNumber(), request.getOperator(), request.getOperationCode(), request.getStepOrder(), request.getSubStepOrder(), request.getInspection(), request.getManuf(), request.getOsp(), request.getNextOperationCode(), request.getNextOperationStepOrder(), request.getNextOperationSubStepOrder(), request.getSequenceNumber(), request.getDateOfOperationFrom(), request.getDateOfOperationTo(), request.getDefectQuantity(), request.getReferenceDesignator(), request.getComponent(), request.getSupplier(), request.getSiteCode(), request.getWorkOrder(), request.getPrevWorkOrder(),
                request.getPartRevision(), request.getInspectionPartRevision(), request.getWorkCenter(), request.getFactoryCode(), request.getLocationCode(), request.getPriority(), request.getWorkOrderStatus(), request.getProject(), request.getRoutingTempUsed(), request.getRoutingTempRev(), request.getPlanner(), request.getDateReleasedFrom(), request.getDateReleasedTo(), request.getDateCompletionScheduledFrom(), request.getDateCompletionScheduledTo(), request.getrStatus(), request.getToolNumber(), request.getNcNumber(), request.getOperatorResponsible(), request.getQueueHours(), userInfo.getLoginId(), gBuObj.getActivateProjAccs(), request.getWorkShift(), request.getEngineering(), request.getManufacturing(), request.getPhantom(), request.getGroupNumber(), request.getNextWorkCenter() );

        if(response != null && response.getTraceElementTransactionsList() != null) {
            List<TraceElemTransactionsQueryResponseObj> traceElementTransListTemp = response.getTraceElementTransactionsList();
            List<TraceElemTransactionsQueryResponseObj> traceElementTransList = new ArrayList<>();
            for(TraceElemTransactionsQueryResponseObj traceElementQueryResponseObj : traceElementTransListTemp) {
                if(!exportLicenseSvc.exportRestricted(traceElementQueryResponseObj.getPartNumber(), "", Boolean.TRUE) && !exportLicenseSvc.exportRestricted(traceElementQueryResponseObj.getComponent(), "", Boolean.TRUE)) {
                    traceElementTransList.add(traceElementQueryResponseObj);
                }
            }
            response.setTraceElementTransactionsList(traceElementTransList);
        }
        return response;
    }

    public SnTransHistUpdateDelRequestDTO updateDelTraceElementTransactionsRecord(SnTransHistUpdateDelRequestDTO request) throws Exception {
        SnTransHistUpdateDelRequestDTO response = new SnTransHistUpdateDelRequestDTO();
        SnTransHist requestData = request.getSnTransHistRecord();
        SnTransHist snTransHistRec = null;
        long SnTransHistPk = 0;
        if(requestData != null) {
            if(request.isIsDeleting() || request.isIsReactivating()) {
                snTransHistRec = snProcDAO.getSnTransHistRecord(requestData.getSnsn(), request.getBusinessUnit(), null);
                if(request.isIsReactivating()) {
                    snTransHistRec.setRStatus("A");
                    snProcDAO.updateSnTransHistRecord(snTransHistRec, false, userInfo.getLoginId(), false);
                } else {
                    snProcDAO.updateSnTransHistRecord(snTransHistRec, true, userInfo.getLoginId(), false);
                }
            } else if(request.isIsUpdating()) {
                snTransHistRec = snProcDAO.getSnTransHistRecord(requestData.getSnsn(), request.getBusinessUnit(), null);
                if(!isNull(snTransHistRec)) {
                    SnTransHistPk = snTransHistRec.getSnTransHistPk();
                } else {
                    response.setMessage("SN_TRANS_HIST_NOT_FOUND");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    return response;
                }
            }

            if(snTransHistRec != null && isNullorEmpty(request.getMessage()) && (!request.isIsDeleting() && !request.isIsReactivating())) {

                if(SnTransHistPk != 0) {
                    snTransHistRec.setSnTransHistPk(SnTransHistPk);
                }

                String[] excluded = {"snTransHistPk", "commentText", "dateModified", "isCommentRevised"};
                if(request.isIsUpdating()) {
                    String[] excludedProperties = {"snTransHistPk", "commentText", "dateModified", "isCommentRevised"};
                    boolean canSave = (PropertyHelper.isModified(snTransHistRec, requestData, false, excludedProperties) || "T".equals(requestData.getIsCommentRevised()));
                    if(canSave) {
                        BeanUtils.copyProperties(requestData, snTransHistRec, excluded);
                        if("T".equalsIgnoreCase(requestData.getIsCommentRevised())) {
                            snTransHistRec.setIsTextRevised("T");
                            snTransHistRec.setTransHistMtsn(memoService.saveMemoHtml("SN", snTransHistRec.getBusinessUnit(), requestData.getCommentText(), snTransHistRec.getTransHistMtsn()));
                        }
                        if(!isNull(snTransHistRec.getNcsn()) && snTransHistRec.getNcsn() > 0){
                            Nonconform ncRec = nonconformanceDAO.getNonconformance(snTransHistRec.getNcsn(), snTransHistRec.getBusinessUnit());
                            snTransHistRec.setNcsn(ncRec.getNcsn());
                            snTransHistRec.setNcnumber(ncRec.getNcnumber());
                        }
                        snProcDAO.updateSnTransHistRecord(snTransHistRec, false, userInfo.getLoginId(), false);
                    } else {
                        response.setMessage("NO_CHANGES_MADE");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    }
                }
                requestData.setIsCommentRevised("F");
                response.setSnTransHistRecord(snTransHistRec);
            }
            if(isNullorEmpty(request.getMessage()) && ( request.isIsCreating() && !request.isIsDeleting() && !request.isIsReactivating())) {
                if(SnTransHistPk != 0) {
                    snTransHistRec.setSnTransHistPk(SnTransHistPk);
                }

                String[] excluded = {"snTransHistPk", "commentText", "dateModified", "isCommentRevised"};
                if(request.isIsCreating()) {
                    snTransHistRec = new SnTransHist();
                    BeanUtils.copyProperties(requestData, snTransHistRec, excluded);
                    if("T".equalsIgnoreCase(requestData.getIsCommentRevised())) {
                        snTransHistRec.setIsTextRevised("T");
                        snTransHistRec.setTransHistMtsn(memoService.saveMemoHtml("SN", snTransHistRec.getBusinessUnit(), requestData.getCommentText(), snTransHistRec.getTransHistMtsn()));
                    }
                    snProcDAO.updateSnTransHistRecord(snTransHistRec, false, userInfo.getLoginId(), true);
                }
                requestData.setIsCommentRevised("F");
                response.setSnTransHistRecord(snTransHistRec);
            }

        } else {
            response.setMessage("NO_SN_TRANS_HIST_RECORD_RECEIVED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }
        return response;
    }

    public GetTraceStatusInternCustSnRelHistResponseDTO getTraceElemTransactionsHistory(GetTraceStatusInternCustSnRelHistRequestDTO request) throws Exception {
        GetTraceStatusInternCustSnRelHistResponseDTO response = new GetTraceStatusInternCustSnRelHistResponseDTO();
        List<SnTransHistAudit> listRecords = snProcDAO.getSnTransHistAuditTrail(request.getSnsn(), request.getBusinessUnit());
        response.setSnTransHistAuditList(listRecords);
        return response;
    }

    public SnSpecInstructionsResponseDTO getSnSpecInstructionsForSnTransHist(SnSpecInstructionsRequestDTO request) throws Exception {
        SnSpecInstructionsResponseDTO response = new SnSpecInstructionsResponseDTO();
        List<SnSpecInstructions> snSpecInstructionsList = snSpecInstDAO.getSnSpecInstructionsForSnTransHist(request.getSnsn(), request.getBusinessUnit(), request.getRevision());
        String snSpecTextHtml = "";
        List<Long> attachmentGrpViewableList = new ArrayList<>();
        List<Long> attachmentGrpList = new ArrayList<>();
        for(SnSpecInstructions record : snSpecInstructionsList) {
            if(record.getAttachmentGrpViewable() > 0) {
                attachmentGrpViewableList.add(record.getAttachmentGrpViewable());
            }
            if(record.getAttachmentGrp() > 0) {
                attachmentGrpList.add(record.getAttachmentGrp());
            }
            if(!isNullorEmpty(snSpecTextHtml)) {
                snSpecTextHtml = snSpecTextHtml.concat("<p style=\"margin-bottom:11px;\"><span style=\"font-family:Calibri,sans-serif;color:#000000;font-size:11pt;\">*************************************************</span></p>");
            }
            MemoRequestDTO memoReq = new MemoRequestDTO();
            memoReq.setBusinessUnit(request.getBusinessUnit());
            memoReq.setrStatus("A");
            memoReq.setModuleType("SN");
            if(record.getSpecInstMtsn() != null) {
                memoReq.setMtsn(record.getSpecInstMtsn());
            }
            MemoResponseDTO memResp = memoService.getMemoText(memoReq, record.getBusinessUnit());
            if(!isNullorEmpty(memResp.getMemoHtml())) {
                snSpecTextHtml = snSpecTextHtml.concat(memResp.getMemoHtml());
            }
            CustomElementGetResponseDTO customElementData =  customdataCaptureService.getElementsByCustomRecord(new CustomElementGetRequestDTO(record.getSnSpecInstructionsPk(), record.getSpecInstRev(), record.getBusinessUnit(), "SNS", "specificInstructions"));
            response.addElements(customElementData.getElements());
            response.setCustomRecordDetail(customElementData.getCustomRecordDetail());
        }
        response.setSnSpecInstructionsList(snSpecInstructionsList);
        response.setAttachmentGrpList(attachmentGrpList);
        response.setAttachmentGrpViewableList(attachmentGrpViewableList);
        response.setSnSpecTextHtml(snSpecTextHtml);
        return response;
    }

    public SerialNumberAssignmentsQueryResultListResponseDTO getSerialNumberAssignmentsQueryResult(InternalCustSerialNumRelQueryRequestDTO request) throws Exception {
        SerialNumberAssignmentsQueryResultListResponseDTO response = null;
        GBusinessUnit gBuObj = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        Date dateTo = request.getDateOfOperationTo();
        if(dateTo != null) {
            dateTo = dateUtils.addDay(DateUtils.truncate(dateTo), 1);
        }
        if(!isNull(userInfo.getRestrictCustomer())) {
            request.setCustomer(userInfo.getRestrictCustomer());
        }
        response = gSerialAssignDAO.getSerialNumberAssignmentsQueryResult(businessUnitList, request.getBusinessUnit(), request.getOperator(), request.getInternalSerialNumber(), request.getAssignRevision(), request.getPartNumber(), request.getEndUsePartModelNumber(), request.getWorkOrder(), request.getCustomerSerialNumber(), request.getSalesOrderNumber(), request.getDateOfOperationFrom(), dateTo, request.getAssetIdentifier(), request.getAssetNumber(), request.getProject(), request.getContract(), request.getContractLine(), request.getCustomer(), request.getLastOperation(), request.getLocationCode(), gBuObj.getActivateProjAccs(), userInfo.getLoginId(), request.getStepOrder(), request.getSubStepOrder(), request.getItemTypeE(), request.getItemTypeM(), request.getItemTypeP());
        if(response != null && response.getSerialNumberAssignmentList() != null) {
            List<SerialNumberAssignmentsQueryResultObj> serialAssignListTemp = response.getSerialNumberAssignmentList();
            List<SerialNumberAssignmentsQueryResultObj> serialAssignList = new ArrayList<>();
            for(SerialNumberAssignmentsQueryResultObj serialAssignObj : serialAssignListTemp) {
                if(!exportLicenseSvc.exportRestricted(serialAssignObj.getPartNumber(), "", Boolean.TRUE)) {
                    serialAssignList.add(serialAssignObj);
                }
            }
            response.setSerialNumberAssignmentList(serialAssignList);
        }
        return response;
    }

    public ModifyKeyDataSnAssignmentsRequestDTO snAssignmentsModiyKeyData(ModifyKeyDataSnAssignmentsRequestDTO request) throws SQLException, Exception {
        ModifyKeyDataSnAssignmentsRequestDTO response = new ModifyKeyDataSnAssignmentsRequestDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        GSerialAssign requestData = request.getgSerialAssignRec();
        if(!isNullorEmpty(request.getNewSn()) && !request.getNewSn().equals(requestData.getSerialnum())) {
            SnSetupDTO snSetup = snSetupDAO.getSnSetup(request.getBusinessUnit());
            List <String> duplicateSerials = gSerialAssignDAO.checkForDuplicateSerials(Collections.singletonList(request.getNewSn()),
                    snSetup.getSnUniqueOrSnPn(), request.getNewPn(), request.getBusinessUnit());
            if(duplicateSerials != null && duplicateSerials.size() > 0) {
                response.setMessage("DUPLICATE_SN_EXIST");
                return response;
            }
        }
        GItemMaster itemMaster = null;
        if(!isNullorEmpty(request.getNewPn()) && !request.getNewPn().equals(requestData.getPartNumber())) {
            itemMaster = itemDAO.getItemMaster(request.getNewPn(), businessUnitList);
            if(itemMaster == null) {
                response.setMessage("INVALID_PN");
                return response;
            }
        }

        if(!isNullorEmpty(request.getNewWo()) && !request.getNewWo().equals(requestData.getWorkOrder())) {
            GWorkOrders wo = workOrderDAO.getGWorkOrder(request.getNewWo(), businessUnitList);
            if(wo == null) {
                response.setMessage("INVALID_WO");
                return response;
            }
        }

        GSerialAssign gSn = gSerialAssignDAO.getGSerialAssignRecord(request.getNewSn(), request.getNewPn(), request.getBusinessUnit());
        if(gSn != null) {
            response.setMessage("DUPLICATE_G_SN_REC_EXIST");
            return response;
        }

        GSerialAssign gSnFromDb = gSerialAssignDAO.getGSerialAssignRecord(requestData.getSerialnum(), requestData.getPartNumber(), request.getBusinessUnit());
        gSnFromDb.setSerialnum(request.getNewSn());
        gSnFromDb.setPartNumber(request.getNewPn());
        gSnFromDb.setWorkOrder(request.getNewWo());
        gSnFromDb.setWhoModified(userInfo.getLoginId());
        gSnFromDb.setDateModified(dateUtils.getCurrentUTCDate());
        gSnFromDb.setRevision(gSnFromDb.getRevision() + 1);
        if(itemMaster != null) {
            gSnFromDb.setModelNumber(itemMaster.getModelNumber());
            gSnFromDb.setItemType(itemMaster.getItemType());
        }

        SnTransCurr snTransCurr = snProcDAO.getSnTranCurrRecord(requestData.getPartNumber(), requestData.getSerialnum(), requestData.getBusinessUnit());
        if (snTransCurr != null) {
            snTransCurr.setSerialnum(gSnFromDb.getSerialnum());
            snTransCurr.setPartNumber(gSnFromDb.getPartNumber());
            snTransCurr.setPrevWorkOrder(snTransCurr.getWorkOrder());
            snTransCurr.setWorkOrder(gSnFromDb.getWorkOrder());
        }

        List<SnTransHist> snTransHistList = snProcDAO.getSnTransHistList(requestData.getSerialnum(), requestData.getPartNumber(), requestData.getBusinessUnit());

        gSerialAssignDAO.updateGSerialAssignSnTransAndSnTransHist(gSnFromDb, snTransCurr, snTransHistList, request.getNewSn(), request.getNewPn(), request.getNewWo(), requestData.getOperator());

        response.setgSerialAssignRec(gSnFromDb);
        return response;
    }

    public SnTransHistListRequestDTO getsnTransHistList(SnTransHistListRequestDTO request) {
        SnTransHistListRequestDTO response = new SnTransHistListRequestDTO();
        List<SnTransHist> snTransHistList = snProcDAO.getSnTransHistList(request.getSerialNumber(), request.getPartNumber(), request.getBusinessUnit());
        response.setSnTransHistList(snTransHistList);
        return response;
    }

    private String checkDuplicateOpCodeExists(String errors, Map<String,Boolean> duplicateExistsMap, String opCode) {
        if (duplicateExistsMap.containsKey(opCode)) {
            if(errors.length() > 0) {
                errors = errors.concat(",");
            }
            errors = errors.concat("ALL_FORCE_OPERATION_CODES_MUST_BE_UNIQUE");
        }
        return errors;
    }
}
