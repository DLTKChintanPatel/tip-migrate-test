// LINT_TAG 9AFD75D63567E8F78FA3F6FE15B9F79D7A7D835EDF3371CAFAEBAA7D837F83D6
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.GPlanningTypeDAO;
import com.tiptech.tipqadatamodel.dao.GRouteCodeDAO;
import com.tiptech.tipqadatamodel.dao.GRouteOperationStepsDAO;
import com.tiptech.tipqadatamodel.dao.GdProgramToLoginDAO;
import com.tiptech.tipqadatamodel.dao.GdProjectToLoginDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.SnSpecInstDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderOperationStepsDAO;
import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GManufacturingChangeRecord;
import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GManufacturingPlanAudit;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationExt;
import com.tiptech.tipqadatamodel.domain.GOperationHist;
import com.tiptech.tipqadatamodel.domain.GOperationToSkill;
import com.tiptech.tipqadatamodel.domain.GOperationToSnDefect;
import com.tiptech.tipqadatamodel.domain.GPlanAppr;
import com.tiptech.tipqadatamodel.domain.GPlanApprTypeApprGrp;
import com.tiptech.tipqadatamodel.domain.GPlanningType;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.GSecToApprGrp;
import com.tiptech.tipqadatamodel.domain.GUiAssetSpecData;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersAudit;
import com.tiptech.tipqadatamodel.domain.GdProgramToLogin;
import com.tiptech.tipqadatamodel.domain.GdProjectToLogin;
import com.tiptech.tipqadatamodel.domain.OperationStepForFilter;
import com.tiptech.tipqadatamodel.domain.SnGrpToAttach;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructionsExt;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.ElementSpecificDataDTO;
import com.tiptech.tipqadatamodel.dto.GRouteOperationStepsDetailsDTO;
import com.tiptech.tipqadatamodel.dto.GetContractRequestDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationDTO;
import com.tiptech.tipqadatamodel.dto.PageHeaderInfoMfgPlanReportDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.SpecificInstructionEditorDTO;
import com.tiptech.tipqadatamodel.dto.WorkInstChangeEventResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkInstructionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationStepModifiedResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResult;
import com.tiptech.tipqadatamodel.dto.WoOpStepResultDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AddOperationCodeToPlanRequestDTO;
import com.tiptech.tipqaservices.dto.AddOperationCodeToPlanResponseDTO;
import com.tiptech.tipqaservices.dto.ApplyPriorManufacturingPlanRequestDTO;
import com.tiptech.tipqaservices.dto.ApplyPriorManufacturingPlanResponseDTO;
import com.tiptech.tipqaservices.dto.CancelChangeEventRequestDTO;
import com.tiptech.tipqaservices.dto.CancelManufacturingaPlanRequestDTO;
import com.tiptech.tipqaservices.dto.CancelManufacturingaPlanResponseDTO;
import com.tiptech.tipqaservices.dto.CancelPlanApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.CloneOperationCodeRequestDTO;
import com.tiptech.tipqaservices.dto.CopyStepsToWorkOrderRequestDTO;
import com.tiptech.tipqaservices.dto.CreateUpdatePlanApprovalRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetRequestDTO;
import com.tiptech.tipqaservices.dto.CustomElementGetResponseDTO;
import com.tiptech.tipqaservices.dto.DeleteGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteGdProjectToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.EnableCustomDataCaptureRequestDTO;
import com.tiptech.tipqaservices.dto.GPlanApprListRequestDTO;
import com.tiptech.tipqaservices.dto.GPlanApprListResponseDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeRequestDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeResponseDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeResponseListDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListResponseDTO;
import com.tiptech.tipqaservices.dto.GdProjectToLoginListRequestDTO;
import com.tiptech.tipqaservices.dto.GdProjectToLoginListResponseDTO;
import com.tiptech.tipqaservices.dto.GetContractListRequestDTO;
import com.tiptech.tipqaservices.dto.GetManufacturingPlanReportRequestDTO;
import com.tiptech.tipqaservices.dto.GetRouteCodeByPlanRequestDTO;
import com.tiptech.tipqaservices.dto.GetSpecificInstructiosForPlanRequestDTO;
import com.tiptech.tipqaservices.dto.GetSpecificInstructiosForPlanResponseDTO;
import com.tiptech.tipqaservices.dto.GetSummeryChagesForPlanRequestDTO;
import com.tiptech.tipqaservices.dto.GetSummeryChagesForPlanResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanAuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanAuditTrailResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanQueryListResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanReportApprovalDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanReportRouteDataDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.MfgOperationCodeForReportDTO;
import com.tiptech.tipqaservices.dto.MfgOperationSkillDefectForReportDTO;
import com.tiptech.tipqaservices.dto.MfgPlanApplyRoutingStepsRequestDTO;
import com.tiptech.tipqaservices.dto.ReportRequestToWriteDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingStepRelationResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RoutingUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SFEFindWorkOrderRequestDTO;
import com.tiptech.tipqaservices.dto.SFEWorkOrderListResponseDTO;
import com.tiptech.tipqaservices.dto.SavePlanApprovalCommentsRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateGdProjectToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateManufacturingPlanRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateManufacturingPlanResponseDTO;
import com.tiptech.tipqaservices.dto.SaveWorkOrderResponseDTO;
import com.tiptech.tipqaservices.dto.SnSpecInstructionsReportDTO;
import com.tiptech.tipqaservices.dto.UpdateReadyForApprovalStatusRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateReadyForApprovalStatusResponseDTO;
import com.tiptech.tipqaservices.dto.WorkInstructionListResponseDTO;
import net.sf.jasperreports.engine.JREmptyDataSource;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import javax.servlet.ServletContext;
import java.io.File;
import java.io.IOException;
import java.math.BigDecimal;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

@Service(value = "ManufacturingPlanService")
@Scope("singleton")
public class ManufacturingPlanService {

    final static Logger logger = LogManager.getLogger(ManufacturingPlanService.class);

    @Autowired
    private GdProgramToLoginDAO gdProgramToLoginDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private AccessControlDAO accessControlDAO;
    
    @Autowired
    private GPlanningTypeDAO gPlanningTypeDAO;
    
    @Autowired
    private ProjectDAO projectDAO;
    
    @Autowired
    private GdProjectToLoginDAO gdProjectToLoginDAO;
    
    @Autowired
    private GRouteCodeDAO gRouteCodeDAO;
    
    @Autowired
    private GRouteOperationStepsDAO gRouteOperationStepsDAO;
    
    @Autowired
    private OperationDAO operationDAO;
    
    @Autowired
    private RoutingCodeService routingCodeService;
    
    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO;
    
    @Autowired
    private QueryService queryService;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private ItemDAO itemDAO;
    
    @Autowired
    private ShopFloorDAO shopFloorDAO;
    
    @Autowired
    private WorkOrderDAO workOrderDAO;
    
    @Autowired
    private WorkOrderOperationStepsDAO workOrderOperationStepsDAO;
    
    @Autowired
    private SnSpecInstDAO snSpecInstDAO;
    
    @Autowired
    private OperationCodeService operationCodeService;
    
    @Autowired
    private CustomDataCaptureService customDataCaptureService;
    
    @Autowired
    private ShopFloorService shopFloorService;
    
    @Autowired
    private UserDAO userDAO;
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private ServletContext context;
    
    @Autowired
    private ReportService reportService;
    
    @Autowired
    private CustomElementDAO customElementDAO;

    @Autowired
    private WorkOrderService workOrderSerive;

    @Autowired
    private CustomElementDAO customElementDao;

    @Autowired
    private UtilService utilService;

    @Autowired
    private UtilDAO utilDAO;

    @Autowired
    private SnSetupDAO snSetUpDAO;

    @Autowired
    private AttachmentsDAO attachmentsDAO;

    public GdProgramToLoginListResponseDTO getGdProgramToLoginList(GdProgramToLoginListRequestDTO request) {
        GdProgramToLoginListResponseDTO response = new GdProgramToLoginListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setGdProgrmaToLoginList(gdProgramToLoginDAO.getGdProgramToLoginList(request.getProgramCode(), businessUnitList));
        return response;
    }
    
    public BaseDTO saveUpdateGdProgramToLogin(SaveUpdateGdProgramToLoginRequestDTO request) throws SQLException {
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GdProgramToLogin> gdProgramToLoginList = request.getGdProgramToLoginList();
        if(gdProgramToLoginList != null && gdProgramToLoginList.size() > 0) {
            boolean isExist = false;
            for(GdProgramToLogin gdProgramToLogin : gdProgramToLoginList) {
                GdProgramToLogin existingGdProgramToLogin = gdProgramToLoginDAO.getGdProgramToLogin(gdProgramToLogin.getProgramCode(), gdProgramToLogin.getLoginid(), businessUnitList);
                if(existingGdProgramToLogin != null) {
                    isExist = true;
                    break;
                }
            }
            
            if(isExist) {
                response.setMessage("DUPLICATE_PROGRAM_TO_APPROVAL_RELATION");
            } else {
                List<String> loginIds = gdProgramToLoginList.stream()
                        .map(item -> item.getLoginid())
                        .collect(Collectors.toList());
                List<AcIds> acIds = accessControlDAO.getLoginIdRecords(loginIds);
                List<String> existingLoginIds = acIds.stream()
                        .map(item -> item.getLoginid())
                        .collect(Collectors.toList());
                
                if(existingLoginIds.containsAll(loginIds)) {
                    Date currentDate = dateUtils.getCurrentDBDate();
                    gdProgramToLoginList = gdProgramToLoginList.stream().map(item -> {
                        item.setWhoModified(userInfo.getLoginId());
                        item.setDateModified(currentDate);
                        return item;
                    }).collect(Collectors.toList());
                    
                    gdProgramToLoginDAO.saveOrUpdateObjects(gdProgramToLoginList);
                } else {
                    response.setMessage("ENTER_VALID_LOGIN_ID");
                }
            }
        }
        
        return response;
    }
    
    public BaseDTO deleteGdProgramToLogin(DeleteGdProgramToLoginRequestDTO request) {
        BaseDTO response = new BaseDTO();
        gdProgramToLoginDAO.deleteObject(request.getGdProgramToLogin());
        return response;
    }
    
    public GPlanningTypeResponseListDTO getGPlanningTypeList(GPlanningTypeRequestDTO request){
        GPlanningTypeResponseListDTO response = new GPlanningTypeResponseListDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setGPlanningTypeList(gPlanningTypeDAO.getGPlanningTypeList(request.getPlanningType(), request.getPlanningDesc(), request.getrStatus(), businessUnitList));
        return response;
    }
    
    public GPlanningTypeResponseDTO saveOrUpdateGPlanningType(GPlanningTypeUpdateRequestDTO request) throws SQLException{
        GPlanningTypeResponseDTO response = new GPlanningTypeResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GPlanningType gPlanningType = gPlanningTypeDAO.getGPlanningType(request.getGPlanningType().getPlanningType(), businessUnitList);
        if(gPlanningType != null && request.isIsNew()) {
            response.setMessage("DUPLICATE_RECORD");
        } else {
            List<GPlanningType> gPlanningTypes = new ArrayList();
            if(request.getGPlanningType().getrStatus().equals("A") && request.getGPlanningType().getIsDefault().equals("T")) {
                GPlanningType defaultPlanningType = gPlanningTypeDAO.getDefaultGPlanningType();
                if(defaultPlanningType != null && defaultPlanningType.getgPlanningTypePk() != request.getGPlanningType().getgPlanningTypePk()){
                    defaultPlanningType.setIsDefault("F");
                    defaultPlanningType.setWhoModified(userInfo.getLoginId());
                    defaultPlanningType.setDateModified(dateUtils.getCurrentDBDate());
                    gPlanningTypes.add(defaultPlanningType);
                }
            }
            request.getGPlanningType().setWhoModified(userInfo.getLoginId());
            request.getGPlanningType().setDateModified(dateUtils.getCurrentDBDate());
            gPlanningTypes.add(request.getGPlanningType());
            gPlanningTypeDAO.saveOrUpdateObjects(gPlanningTypes);
            response.setGPlanningType(gPlanningTypeDAO.getGPlanningType(request.getGPlanningType().getPlanningType(), businessUnitList));
        }
        return response;
    }
    
    public GetContractListRequestDTO getContractList(GetContractRequestDTO request){
        GetContractListRequestDTO response = new GetContractListRequestDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setContractList(projectDAO.getContractList(request.getProject(), request.getContract(), request.getPriorityRating(), request.getRStatus(), businessUnitList));
        return response;
    } 
    
    public GdProjectToLoginListResponseDTO getGdProjectToLoginList(GdProjectToLoginListRequestDTO request){
        GdProjectToLoginListResponseDTO response = new GdProjectToLoginListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setGdProjectToLoginList(gdProjectToLoginDAO.getGdProjectToLoginList(request.getProject(), businessUnitList));
        return response;
    }
    
    public BaseDTO saveUpdateGdProjectToLogin(SaveUpdateGdProjectToLoginRequestDTO request) throws SQLException{
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GdProjectToLogin> gdProjectToLoginList = request.getGdProjectToLoginList();
        if(gdProjectToLoginList != null && gdProjectToLoginList.size() > 0){
            boolean isExist = false;
            for(GdProjectToLogin gdProjectToLogin : gdProjectToLoginList){
                GdProjectToLogin existingGdProjectToLogin = gdProjectToLoginDAO.getGdProjectToLogin(gdProjectToLogin.getProject(), gdProjectToLogin.getLoginid(), businessUnitList);
                if(existingGdProjectToLogin != null){
                    isExist = true;
                    break;
                }
            }
            if(isExist){
                response.setMessage("DUPLICATE_PROJECT_TO_PLAN_APPROVAL_REL");
            } else{
                List<String> loginIds = gdProjectToLoginList.stream()
                        .map(item -> item.getLoginid())
                        .collect(Collectors.toList());
                List<AcIds> acIds = accessControlDAO.getLoginIdRecords(loginIds);
                List<String> existingLoginIds = acIds.stream().map(item -> item.getLoginid())
                        .collect(Collectors.toList());
                if(existingLoginIds.containsAll(loginIds)) {
                    Date currentDate = dateUtils.getCurrentDBDate();
                    gdProjectToLoginList = gdProjectToLoginList.stream().map(item -> {
                        item.setWhoModified(userInfo.getLoginId());
                        item.setDateModified(currentDate);
                        return item;
                    }).collect(Collectors.toList());
                    
                    gdProgramToLoginDAO.saveOrUpdateObjects(gdProjectToLoginList);
                } else {
                    response.setMessage("ENTER_VALID_LOGIN_ID");
                }
            }
        }
        return  response;
    }
    
    public BaseDTO deleteGdProjectToLogin(DeleteGdProjectToLoginRequestDTO request){
        BaseDTO response = new BaseDTO();
        gdProjectToLoginDAO.deleteObject(request.getGdProjectToLogin());
        return response;
    }

    public RoutingStepRelationResponseDTO getRouteCodeByManufacturingPlan(
            long planNumber, long planRevision, String buesinessUnit) {
        GetRouteCodeByPlanRequestDTO request = new GetRouteCodeByPlanRequestDTO();
        request.setBusinessUnit(buesinessUnit);
        request.setPlanNumber(planNumber);
        request.setPlanRevision(planRevision);
        return getRouteCodeByManufacturingPlan(request);
    }
    
    public RoutingStepRelationResponseDTO getRouteCodeByManufacturingPlan(GetRouteCodeByPlanRequestDTO request) {
        RoutingStepRelationResponseDTO response = new RoutingStepRelationResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GRouteCode routeCode = gRouteCodeDAO.getLatestRouteCodeByManufacturingPlan(request.getPlanNumber(), request.getPlanRevision(), businessUnitList, "A", request.getRouteCode());
        response.setgRouteCode(routeCode);
        if(routeCode != null) {
            List<GRouteOperationSteps> opSteps = gRouteCodeDAO.getRouteOperationDetail(routeCode.getRouteCode(), routeCode.getRouteRev(), routeCode.getRoutingSequenceId(), businessUnitList, routeCode.getRouteNumber(),
                    routeCode.getPlanNumber(), routeCode.getPlanRevision(), routeCode.getMrpRouteRev(), routeCode.getAlternate());
            if (opSteps != null && opSteps.size() > 0) {
                for (GRouteOperationSteps opstep : opSteps) {
                    if (!isNullorEmpty(opstep.getOperationCode())) {
                        GOperation operationCode = operationDAO.getOperationByHist(opstep.getGOperationHistPk());
                        if (!isNull(operationCode)) {
                            opstep.setCommonOperation(operationCode.getCommonOperation());
                            opstep.setCloneAssociatedSpecInst(operationCode.getCloneAssociatedSpecInst());
                        }
                    }
                }
            }
            response.setOperationSteps(opSteps);
        }
        return response;
    }

    public OperationCodeQueryResponseDTO getOperationCodeDetailsList(MfgPlanApplyRoutingStepsRequestDTO request) {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        OperationCodeQueryResponseDTO response = new OperationCodeQueryResponseDTO();
        response.setOperationCodeList(operationDAO.getOperationListForMfg(request.getPlanNumber(), request.getPlanRevision(), businessUnitList));
        return response;
    }
    
    public void convertMockDataToCloneDataSegmentForOperation(List<List<GUiCustomRecords>> oldOperationList, List<GOperation> newOperationList) throws SQLException {
        if(oldOperationList == null || newOperationList == null) {
            return;
        }
        List<GOperation> operationList = new ArrayList<>();
        List<GOperation> nOperationList = new ArrayList<>();
        for(int i=0 ;i<oldOperationList.size();i++) {
            if(oldOperationList.get(i) != null && !oldOperationList.get(i).isEmpty()) {
                GOperation op = new GOperation();
                op.setGOperationPk(oldOperationList.get(i).get(0).getModuleFk());
                op.setRevision(oldOperationList.get(i).get(0).getModuleRev());
                operationList.add(op);
                nOperationList.add(newOperationList.get(i));
            }
        }
        cloneDataSegmentForOperation(operationList, nOperationList);
    }
    
    public void cloneDataSegmentForOperation(List<GOperation> oldOperationList, List<GOperation> newOperationList) throws SQLException{
        if(oldOperationList == null || newOperationList == null) {
            return;
        }
        
        for(int i=0 ;i<oldOperationList.size();i++) {
            GOperation oldOperationRecord = oldOperationList.get(i);
            GOperation newOperationRecord = newOperationList.get(i);
            if(oldOperationRecord != null && newOperationRecord != null) {
                CustomElementGetRequestDTO customElementRequest = new CustomElementGetRequestDTO();
                customElementRequest.setModuleFk(oldOperationRecord.getGOperationPk());
                customElementRequest.setModuleRev(oldOperationRecord.getRevision());
                customElementRequest.setModuleName("SN");
                CustomElementGetResponseDTO customElementsForOldOperation = customDataCaptureService
                        .getElementsByCustomRecord(customElementRequest);
                if(customElementsForOldOperation.getCustomRecordDetail() != null) {
                    customDataCaptureService.copyElementsToNewRecord(
                            customElementsForOldOperation.getElements(),
                            newOperationRecord.getGOperationPk(),
                            newOperationRecord.getRevision(),
                            customElementsForOldOperation
                                    .getCustomRecordDetail()
                                    .getModuleName(),
                            userInfo.getLoginId(),
                            customElementsForOldOperation
                                    .getCustomRecordDetail()
                                    .getEnableCustomDataCapture());
                }
            }
        }
        customDataCaptureService.copyOperationTimeLapseEventData(oldOperationList, newOperationList);
    }

    public List<String> findRemovedOperationsComparingRouteSteps(List<GRouteOperationSteps> oldSteps, List<GRouteOperationSteps> newSteps) {
        Set<String> deletedOperations = new HashSet<>();
        Set<String> operationSet = new HashSet<>();
        for(GRouteOperationSteps newStep: newSteps) {
            operationSet.add(newStep.getOperationCode());
        }
        for(GRouteOperationSteps oldStep: oldSteps) {
            if(!operationSet.contains(oldStep.getOperationCode())) {
                deletedOperations.add(oldStep.getOperationCode());
            }
        }
        return new ArrayList<>(deletedOperations);
    }

    private List<GRouteOperationSteps> findUnusedRouteSteps(List<GRouteOperationSteps> oldSteps, List<GRouteOperationSteps> newSteps, List<String> ignoringOperations) {
        Set<String> stepOrderSet = new HashSet<>();
        List<GRouteOperationSteps> unusedSteps = new ArrayList<>();
        for(GRouteOperationSteps newStep: newSteps) {
            stepOrderSet.add(newStep.getStepOrder() + "#" + newStep.getStepOrderSub() + "#" + newStep.getOperationCode());
        }
        for(GRouteOperationSteps oldStep: oldSteps) {
            if(!stepOrderSet.contains(oldStep.getStepOrder() + "#" + oldStep.getStepOrderSub() + "#" + oldStep.getOperationCode()) && !ignoringOperations.contains(oldStep.getOperationCode())) {
                unusedSteps.add(oldStep);
            }
        }
        return unusedSteps;
    }

    public RoutingUpdateResponseDTO applyRoutingOperationSteps(MfgPlanApplyRoutingStepsRequestDTO req) throws Throwable {
        RoutingUpdateResponseDTO response = new RoutingUpdateResponseDTO();
        List<GRouteOperationSteps> opSteps = req.getOperationSteps();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<Object> saveObjectList = new ArrayList<>();
        List<GOperation> operationList = new ArrayList<>();
        List<GOperation> oldOperationList = new ArrayList<>();
        List<List<GUiCustomRecords> > captureList = new ArrayList<>();
        if(req.getForceCloneOperationList() == null) {
            req.setForceCloneOperationList(new ArrayList<>());
        }
        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(req.getPlanNumber(), req.getPlanRevision(), businessUnitList, null);

        // Finding the operations that are not being used anymore under this plan and inactivating them and associated instructions
        List<GRouteOperationSteps> oldOperationSteps = routingCodeService.getOperationStepsForRoute(req.getRouteCode());
        List<String> unusedOperationList = findRemovedOperationsComparingRouteSteps(oldOperationSteps, opSteps);
        saveObjectList.addAll(operationCodeService.getRecordsAssociatedToTheOperationListAndPlanInactivatingParams(
                unusedOperationList, req.getPlanNumber(), req.getPlanRevision(), req.getBusinessUnit(), true));
        // Reference: TWJ-232
        List<GRouteOperationSteps> unusedRouteSteps = findUnusedRouteSteps(oldOperationSteps, opSteps, unusedOperationList);
        saveObjectList.addAll(operationCodeService.getInstructionsAssociatedToTheRouteStepInactivated(
                unusedRouteSteps, businessUnitList, plan));

        List<GRouteOperationSteps> newRouteSteps = findUnusedRouteSteps(opSteps, oldOperationSteps, unusedOperationList); // Reversing the source and destination to get the new route steps
        Set<String> newRouteStepSet = new HashSet<>();
        for(GRouteOperationSteps step: newRouteSteps) {
            newRouteStepSet.add(step.getStepOrder() + "#" + step.getStepOrderSub() + "#" + step.getOperationCode());
        }

        List<SnSpecInstructions> instructionList = new ArrayList<>();
        Map<Long, SnSpecInstructions> newInstructionSnToOldInstructionMap = new HashMap<>();
        Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts = new HashMap<>();
        Map<String, GOperation> updatedOperationByStep = new HashMap<>();
        List<GRouteOperationSteps> operationStepsToSave = new ArrayList<>();

        for (GRouteOperationSteps step : opSteps) {
            List<GUiCustomRecords> customRecords = new ArrayList<>();
            String stepKey = step.getStepOrder() + "#" + step.getStepOrderSub() + "#" + step.getOperationCode();
            GOperation origOperation = operationDAO.getOperationByHist(step.getGOperationHistPk());
            if(origOperation == null) {
                continue;
            }
            boolean continueCloneOperation = true;

//            GOperation origOperation = operationDAO.getOperationCodeForStep(step.getOperationCode(), businessUnitList, step.getPlanNumber(), step.getPlanRevision(), step.getOpcodeRevision());
            if(newRouteStepSet.contains(step.getStepOrder() + "#" + step.getStepOrderSub() + "#" + step.getOperationCode())) {
                cloneSpecInstForCurrentOpStep(step, plan, origOperation, instructionList, newInstructionSnToOldInstructionMap, businessUnitList, req.getRouteCode().getRouteCode(), req.getRouteCode().getRouteNumber(), 0, 0);

                if (canClonePlanZeroSpecificInstAssociatedWithOpCode(origOperation)) {
                    cloneSpecicInstForOpStepWithPlanZero(
                            step,
                            plan,
                            origOperation,
                            instructionList,
                            dataSegmentsOfPlanZeroInsts,
                            businessUnitList,
                            req.getRouteCode().getRouteCode(),
                            req.getRouteCode().getRouteNumber(),
                            step.getStepOrder(),
                            step.getStepOrderSub());
                }
            }
            if(!"T".equals(origOperation.getCommonOperation())) {
                for (GOperation op : oldOperationList) {
                    if (op.getOperationCode() == null ? step.getOperationCode() == null : op.getOperationCode().equals(step.getOperationCode())) {
                        step.setOpcodeRevision(op.getRevision());
                        if(op.getGOperationHistPk() != null && op.getGOperationHistPk() != 0) {
                            step.setGOperationHistPk(op.getGOperationHistPk());
                        } else {
                            updatedOperationByStep.put(stepKey, op);
                        }
                        continueCloneOperation = false;
                    }
                }
            } else {
                step.setOpcodeRevision(origOperation.getRevision());
                step.setGOperationHistPk(origOperation.getGOperationHistPk());
                continueCloneOperation = false;
            }

            if(!continueCloneOperation) {
                continue;
            }
            
            GOperation gOperationByPlanCheck = operationDAO.getOperation(step.getOperationCode(), req.getPlanNumber(), req.getPlanRevision(), businessUnitList);
            boolean shouldSaveOrUpdateOperation = gOperationByPlanCheck == null || "I".equals(gOperationByPlanCheck.getRStatus());

            GOperation gOp = new GOperation();
            if(shouldSaveOrUpdateOperation) {
                gOp = operationDAO.cloneOperationCodeForPlan(step, businessUnitList,
                        req.getPlanNumber(), req.getPlanRevision(), userInfo.getLoginId(),
                        true, saveObjectList, customRecords, req.getForceCloneOperationList().contains(step.getOperationCode()));
            } else {
                gOp = gOperationByPlanCheck;
            }
            if(gOp != null) {
                oldOperationList.add(gOp);
                step.setOperationCode(gOp.getOperationCode());
                step.setOpcodeRevision(gOp.getRevision());
                step.setGOperationHistPk(gOp.getGOperationHistPk());
                if(shouldSaveOrUpdateOperation) {
                    operationList.add(gOp);
                    updatedOperationByStep.put(stepKey, gOp);
                    captureList.add(customRecords);
                }
            }
        }

        for (GRouteOperationSteps step : opSteps) {
            step.setPlanNumber(req.getPlanNumber());
            step.setPlanRevision(req.getPlanRevision());
        }

        RoutingUpdateRequestDTO applyReqDto = new RoutingUpdateRequestDTO();
        applyReqDto.setIsNew(false);
        applyReqDto.setOperationSteps(opSteps);
        applyReqDto.setRouteCode(req.getRouteCode());
        applyReqDto.setBusinessUnit(req.getBusinessUnit());
        GRouteCode routeNew = routingCodeService.getSaveObjectListForApplyRouteUpdates(applyReqDto, saveObjectList, operationStepsToSave, false);

        operationDAO.saveObjectListOfOperationWithCapture(saveObjectList, operationList, captureList, instructionList, operationStepsToSave, updatedOperationByStep);
        convertMockDataToCloneDataSegmentForOperation(captureList, operationList);
        operationDAO.saveOrUpdate(updateChangeEventForRouting(routeNew, routeNew.getPlanNumber(), routeNew.getPlanRevision(), businessUnitList));
        
        response.setRouteCode(gRouteCodeDAO.getRouteCodeDetail(routeNew.getRouteCode(), routeNew.getRouteRev(), routeNew.getRoutingSequenceId(), businessUnitList, "A",
                routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getMrpRouteRev(), routeNew.getAlternate()));
        List<GRouteOperationSteps> operationSteps = gRouteCodeDAO.getRouteOperationDetail(routeNew.getRouteCode(), routeNew.getRouteRev(), routeNew.getRoutingSequenceId(), businessUnitList, routeNew.getRouteNumber(),
                routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getMrpRouteRev(), routeNew.getAlternate());
        routingCodeService.sortOperationStepsBasedOnStepOrderAndStepOrderSub(operationSteps);
        response.setOperationSteps(operationSteps);

        for (Map.Entry<Long, SnSpecInstructions> entry : newInstructionSnToOldInstructionMap.entrySet()) {
            SnSpecInstructions newInst = snSpecInstDAO.getSpecificInstructionDetails(entry.getKey(), req.getBusinessUnit(), null);
            if(newInst != null){
                updateSnInstructionsDataSegments(newInst, entry.getValue());
            }
        }
        updateDataSegmentsForPlanZeroInstructions(dataSegmentsOfPlanZeroInsts, req.getBusinessUnit());
        return response;
    }

    public GManufacturingPlan findDuplicatePlanMatchingHeaders(GManufacturingPlan plan) {
        GManufacturingPlan duplicatePlan = null;
        List<GManufacturingPlan> matchedPlans = manufacturingPlanDAO.getAllPlanMatchingPartAlternateMrp(
                plan.getPartNumber(),
                plan.getPartRevision(),
                plan.getAlternate(),
                plan.getMrpRouteRev(),
                businessUnitService.getBusinessUnitList(plan.getBusinessUnit()),
                plan.getPlanNumber()
        );
        if(matchedPlans != null && !matchedPlans.isEmpty()) {
            duplicatePlan = matchedPlans.get(0);
        }
        return duplicatePlan;
    }

    public RoutingUpdateResponseDTO addRouteToPlan(MfgPlanApplyRoutingStepsRequestDTO req) throws SQLException, Throwable {

        logger.error("TEMP : About to add route to plan : "+req);

        RoutingUpdateResponseDTO response = new RoutingUpdateResponseDTO();

        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GRouteCode routeCode = gRouteCodeDAO.getRouteCode(
                req.getRouteCode().getRouteCode(),
                businessUnitList, req.getRouteCode().getRoutingSequenceId(),
                req.getRouteCode().getRouteNumber(),
                req.getRouteCode().getPlanNumber(),
                req.getRouteCode().getPlanRevision(),
                req.getRouteCode().getMrpRouteRev(), 
                req.getRouteCode().getAlternate());

        logger.error("TEMP : Route Code Record retrieved from DB is : "+routeCode);

        boolean cloneRouteCode = true;

        long planNumber = ((req.getPlanNumber() != null) ? req.getPlanNumber() : 0L);
        long planRevision = ((req.getPlanRevision() != null) ? req.getPlanRevision() : 0L);

        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(planNumber, planRevision, businessUnitList, null);
        logger.error("TEMP : Mfg Plan retrieved from DB is : "+plan);
        if(req.isOverwritePlanAlternate()) {
            plan.setAlternate(routeCode.getAlternate());
        }
        if (plan != null && routeCode != null && !isNullorEmpty(routeCode.getMrpRouteRev()) && "NEW".equals(plan.getMrpRouteRev())) {
            plan.setMrpRouteRev(routeCode.getMrpRouteRev());
        }

        GManufacturingPlan duplicateManufacturingPlan = findDuplicatePlanMatchingHeaders(plan);
        if(duplicateManufacturingPlan != null) { // means found
            response.setMessage("DUPLICATE_PLAN_EXISTS_WITH_PART_NUMBER_PART_REVISION_ALTERNATE_AND_MRP_REVISION");
            response.setDuplicatePlanDetails(duplicateManufacturingPlan);
            return response;
        }

        List<SnSpecInstructions> instructionList = new ArrayList<>();
        //update specific instructions
        Map<Long,SnSpecInstructions> instuctionRelList = new HashMap<Long,SnSpecInstructions>();
        List<GOperation> oldOperationList = new ArrayList<>();
        List<GOperation> operationList = new ArrayList<>();
        List<List<GUiCustomRecords> > captureList = new ArrayList<>();
        Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts = new HashMap<>();
        List<GRouteOperationSteps> steps = gRouteCodeDAO.getRouteOperationDetail(
                req.getRouteCode().getRouteCode(),
                req.getRouteCode().getRouteRev(),
                req.getRouteCode().getRoutingSequenceId(),
                businessUnitList,
                req.getRouteCode().getRouteNumber(),
                req.getRouteCode().getPlanNumber(),
                req.getRouteCode().getPlanRevision(),
                req.getRouteCode().getMrpRouteRev(),
                req.getRouteCode().getAlternate());

        logger.error("TEMP : Route Operation Steps retrieved from DB are : "+steps);
        List<Object> saveObjectList = new ArrayList<>();
        Map<String, GOperation> updatedOperationByStep = new HashMap<>();
        List<GRouteOperationSteps> operationStepsToSave = new ArrayList<>();

        for (GRouteOperationSteps step : steps) {
            if("N/A".equals(step.getOperationCode())) {
                continue;
            }
            String stepKey = step.getStepOrder() + "#" + step.getStepOrderSub() + "#" + step.getOperationCode();

            GOperation origOperation = operationDAO.getOperationByHist(step.getGOperationHistPk());
            if(origOperation == null) {
                continue;
            }
            boolean continueCloneOperation = true;

//            GOperation origOperation = operationDAO.getOperationCodeForStep(step.getOperationCode(), businessUnitList, step.getPlanNumber(), step.getPlanRevision(), step.getOpcodeRevision());
            logger.error("TEMP : origOperation retrieved from DB is : "+origOperation);
            cloneSpecInstForCurrentOpStep(step, plan, origOperation, instructionList, instuctionRelList, businessUnitList, routeCode.getRouteCode(), routeCode.getRouteNumber(), 0, 0);

            if(!"T".equals(origOperation.getCommonOperation())) {
                for (GOperation op : oldOperationList) {
                    if (op.getOperationCode() == null ? step.getOperationCode() == null : op.getOperationCode().equals(step.getOperationCode())) {
                        step.setOpcodeRevision(op.getRevision());
                        if(op.getGOperationHistPk() != null && op.getGOperationHistPk() != 0) {
                            step.setGOperationHistPk(op.getGOperationHistPk());
                        } else {
                            updatedOperationByStep.put(stepKey, op);
                        }
                        continueCloneOperation = false;
                    }
                }
            } else {
                step.setOpcodeRevision(origOperation.getRevision());
                step.setGOperationHistPk(origOperation.getGOperationHistPk());
                continueCloneOperation = false;
            }

            if (!continueCloneOperation) {
                continue;
            }

            if (canClonePlanZeroSpecificInstAssociatedWithOpCode(origOperation)) {
                cloneSpecicInstForOpStepWithPlanZero(
                        step,
                        plan,
                        origOperation,
                        instructionList,
                        dataSegmentsOfPlanZeroInsts,
                        businessUnitList,
                        routeCode.getRouteCode(),
                        routeCode.getRouteNumber(),
                        step.getStepOrder(),
                        step.getStepOrderSub());
            }

            List<GUiCustomRecords> customRecords = new ArrayList<>();

            GOperation gOperationByPlanCheck = operationDAO.getOperation(step.getOperationCode(), req.getPlanNumber(), req.getPlanRevision(), businessUnitList);
            logger.error("TEMP : gOperationByPlanCheck retrieved from DB is : "+gOperationByPlanCheck);

            boolean shouldSaveOrUpdateOperation = gOperationByPlanCheck == null || "I".equals(gOperationByPlanCheck.getRStatus());
            GOperation gOp = new GOperation();
            if (shouldSaveOrUpdateOperation) {
                gOp = operationDAO.cloneOperationCodeForPlan(step, businessUnitList,
                        planNumber, planRevision, userInfo.getLoginId(),
                        true, saveObjectList, customRecords);
                logger.error("TEMP : cloneOperationCodeForPlan retrieved from DB is : "+gOp);
            } else {
                gOp = gOperationByPlanCheck;
            }

            if(gOp != null) {
                oldOperationList.add(gOp);
                step.setOperationCode(gOp.getOperationCode());
                step.setOpcodeRevision(gOp.getRevision());
                step.setGOperationHistPk(gOp.getGOperationHistPk());
                if(shouldSaveOrUpdateOperation) {
                    operationList.add(gOp);
                    updatedOperationByStep.put(stepKey, gOp);
                    captureList.add(customRecords);
                }
            } else {
                oldOperationList.add(origOperation);
            }
        }


        for (GRouteOperationSteps step : steps) {
            step.setPlanNumber(planNumber);
            step.setPlanRevision(planRevision);
        }

        routeCode.setPlanNumber(planNumber);
        routeCode.setPlanRevision(planRevision);
        routeCode.setPlanApprovalStatus("NEW");

        RoutingUpdateRequestDTO applyReqDto = new RoutingUpdateRequestDTO();
        applyReqDto.setIsNew(false);
        applyReqDto.setOperationSteps(steps);
        applyReqDto.setRouteCode(routeCode);
        applyReqDto.setBusinessUnit(req.getBusinessUnit());

        GRouteCode routeNew = routingCodeService.getSaveObjectListForApplyRouteUpdates(applyReqDto, saveObjectList, operationStepsToSave, cloneRouteCode);
        logger.error("TEMP : routeNew saved to  DB is : "+routeNew);
        plan.setAuditRevision(plan.getAuditRevision() + 1);
        saveObjectList.add(plan);
        GManufacturingPlanAudit planHist = new GManufacturingPlanAudit();
        BeanUtils.copyProperties(plan, planHist);
        saveObjectList.add(planHist);
        if (!operationList.isEmpty()) {
            saveObjectList.add(updateChangeEventForAll(req.getPlanNumber(), req.getPlanRevision(), businessUnitList, "O", "NEW"));
        }
        if (!instructionList.isEmpty()) {
            saveObjectList.add(updateChangeEventForAll(req.getPlanNumber(), req.getPlanRevision(), businessUnitList, "S", "NEW"));
        }
        logger.error("TEMP : Before saveObjectListOfOperationWithCapture");
        operationDAO.saveObjectListOfOperationWithCapture(saveObjectList, operationList, captureList, instructionList, operationStepsToSave, updatedOperationByStep);
        logger.error("TEMP : After saveObjectListOfOperationWithCapture");
        convertMockDataToCloneDataSegmentForOperation(captureList, operationList);
        logger.error("TEMP : After convertMockDataToCloneDataSegmentForOperation");
        response.setRouteCode(gRouteCodeDAO.getRouteCodeDetail(routeNew.getRouteCode(), routeNew.getRouteRev(), routeNew.getRoutingSequenceId(), businessUnitList, "A",
                routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeCode.getMrpRouteRev(), routeCode.getAlternate()));
        logger.error("TEMP : response routeCode : "+response.getRouteCode());
        response.setOperationSteps(gRouteCodeDAO.getRouteOperationDetail(routeNew.getRouteCode(), routeNew.getRouteRev(), routeNew.getRoutingSequenceId(), businessUnitList, routeNew.getRouteNumber(),
                routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getMrpRouteRev(), routeNew.getAlternate()));
        logger.error("TEMP : response OperationSteps : "+response.getOperationSteps());
        operationDAO.saveOrUpdate(updateChangeEventForRouting(routeNew, routeNew.getPlanNumber(), routeNew.getPlanRevision(), businessUnitList));
        logger.error("TEMP : After saving/updates to Route");
        GManufacturingPlan gManufacturingPlan = manufacturingPlanDAO.getManufacturingPlan(req.getPlanNumber(), req.getPlanRevision(), businessUnitList, null);
        gManufacturingPlan.setAuditRevision(gManufacturingPlan.getAuditRevision() + 1);
        gManufacturingPlan.setWhoModified(userInfo.getLoginId());
        gManufacturingPlan.setDateModified(dateUtils.getCurrentDBDate());
        manufacturingPlanDAO.saveOrUpdateManufacturingPlan(gManufacturingPlan, null);
        logger.error("TEMP : After saving MfgPlan");
        for (Map.Entry<Long, SnSpecInstructions> entry : instuctionRelList.entrySet()) {
             SnSpecInstructions newInst = snSpecInstDAO.getSpecificInstructionDetails(entry.getKey(), gManufacturingPlan.getBusinessUnit(), null);
             if(newInst != null){
                updateSnInstructionsDataSegments(newInst, entry.getValue());
            }
        }
        updateDataSegmentsForPlanZeroInstructions(dataSegmentsOfPlanZeroInsts, gManufacturingPlan.getBusinessUnit());
        logger.error("TEMP : Done adding route to plan");
        return response;
    }

    public RoutingUpdateResponseDTO copyPlanRouteSteps(MfgPlanApplyRoutingStepsRequestDTO req) throws Throwable {
        //return copyPlanRouteSteps(req, null, false);
        RoutingUpdateResponseDTO response = new RoutingUpdateResponseDTO();
        
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GRouteCode rc = req.getRouteCode();
        GRouteCode routeCode = gRouteCodeDAO.getRouteCodeDetail(rc.getRouteCode(), rc.getRouteRev(), rc.getRoutingSequenceId(), businessUnitList, "A",
                rc.getPlanNumber(), rc.getPlanRevision(), rc.getMrpRouteRev(), rc.getAlternate());
        
        List<GRouteOperationSteps> steps = gRouteCodeDAO.getRouteOperationDetail(
                routeCode.getRouteCode(),
                routeCode.getRouteRev(),
                routeCode.getRoutingSequenceId(),
                businessUnitList,
                routeCode.getRouteNumber(),
                routeCode.getPlanNumber(),
                routeCode.getPlanRevision(),
                routeCode.getMrpRouteRev(),
                routeCode.getAlternate());
        
        List<GRouteOperationSteps> addsteps = req.getOperationSteps();
        
        long newRouteRev = routeCode.getRouteRev() + 1;
        
        // remove any 'common operation', cannot add those via copy
        Iterator iter = addsteps.iterator();
        while (iter.hasNext()) {
            GRouteOperationSteps addstep = (GRouteOperationSteps) iter.next();
            GOperation addOperationRecord = operationDAO.getOperationByHist(addstep.getGOperationHistPk());
//            GOperation addOperationRecord = operationCodeService.getPlanSpecificOperation(addstep.getOperationCode(), addstep.getPlanNumber(), addstep.getPlanRevision(), businessUnitList);
//            if ( addOperationRecord == null || "T".equals(addOperationRecord.getCommonOperation())) {
//                iter.remove();
//            }
            //twj - 2251 -jmw copy and step regardless of the operation Method
            if ( addOperationRecord == null) {
                iter.remove();
            }
        }
        
        if (addsteps.isEmpty()) {
            throw new RuntimeException("NO_VALID_STEPS_TO_ADD");
        }
        
        // get list of routeOperationSteps we need to remove because new items are coming in via copy
        List<GRouteOperationSteps> toDeleteSteps = steps.stream().filter((s) -> (addsteps.stream().anyMatch((n) -> n.getStepOrder() == s.getStepOrder() && n.getStepOrderSub() == s.getStepOrderSub()))).collect( Collectors.toList());
        
        
        GManufacturingPlan addPlan = null;
        GManufacturingPlan mfgPlan = manufacturingPlanDAO.getManufacturingPlan(routeCode.getPlanNumber(), routeCode.getPlanRevision(), businessUnitList, null);
        
        // 'delete' existing step/substep data
        Date now = dateUtils.getCurrentDBDate();
        for ( GRouteOperationSteps delStep : toDeleteSteps ) {
            // delete spec instructions
            List<SnSpecInstructions> curInstructions = gRouteCodeDAO.getSnSpecInstForOperationAndPlan(delStep.getOperationCode(),
                            mfgPlan.getPartNumber(), mfgPlan.getPartRevision(), mfgPlan.getPlanNumber(), mfgPlan.getPlanRevision(), businessUnitList);
            for (SnSpecInstructions inst : curInstructions) {
                inst.setRStatus("I");
                inst.setSpecInstRev(inst.getSpecInstRev() + 1);
                inst.setWhoModified(userInfo.getLoginId());
                inst.setDateModified(now);
                snSpecInstDAO.saveOrUpdateSnSpecInstruction(inst);
            }

            GOperation opRec = operationDAO.getOperation(delStep.getOperationCode(), delStep.getPlanNumber(), delStep.getPlanRevision(), businessUnitList);
            if (opRec != null) {
                opRec.setRStatus("I");
                opRec.setRevision(opRec.getRevision() + 1);
                opRec.setWhoModified(userInfo.getLoginId());
                opRec.setDateModified(now);
                operationDAO.saveOrUpdateOperationCode(opRec, false);
            }

        }
        // copy existing steps that we're not deleting to new routeRev, effectively deleting those steps from current routing (still held in table)
        for ( GRouteOperationSteps step : steps ) {
            if (!toDeleteSteps.contains(step)) {
                GRouteOperationSteps newstep = new GRouteOperationSteps();
                copyProperties(step, newstep);
                newstep.setGRouteOperationStepsPk(0);
                newstep.setRouteRev(newRouteRev);
                gRouteOperationStepsDAO.saveOrUpdateGRouteOperationSteps(newstep, true);
            }
        }

        List<GOperation> oldOperationList = new ArrayList<>();
        List<GOperation> newOperationList = new ArrayList<>();

        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(req.getPlanNumber(), req.getPlanRevision(), businessUnitList, null);
        Map<Long, SnSpecInstructions> newInstructionSnToOldInstructionMap = new HashMap<>();

        Map<String, String> toDeleteStepsMap = new HashMap<>();
        if (toDeleteSteps != null) {
            for (GRouteOperationSteps step : toDeleteSteps) {
                toDeleteStepsMap.put(step.getStepOrder() + "#" + step.getStepOrderSub(), step.getFromHost());
            }
        }

        Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts = new HashMap<>();

        //copy new step/substep
        for ( GRouteOperationSteps addstep : addsteps ) {
            
            if ( addPlan == null ) {
                addPlan = manufacturingPlanDAO.getManufacturingPlan(addstep.getPlanNumber(), addstep.getPlanRevision(), businessUnitList, null);
            }

            GOperation origOperation = operationDAO.getOperationByHist(addstep.getGOperationHistPk());
            if(origOperation == null) {
                continue;
            }
//            GOperation oldOperationRecord = operationDAO.getOperation(addstep.getOperationCode(), addstep.getPlanNumber(), addstep.getPlanRevision(), businessUnitList);

            oldOperationList.add(origOperation);

            CloneOperationCodeRequestDTO reqc = new CloneOperationCodeRequestDTO();
            reqc.setBusinessUnit(addstep.getBusinessUnit());
            reqc.setOldPlan(addPlan);
            reqc.setNewPlan(mfgPlan);
            reqc.setOldOperationCode(addstep.getOperationCode());
            reqc.setgRouteCode(routeCode);
            reqc.setRouteStep(addstep);

//            GOperation origOperation = operationDAO.getOperationCodeForStep(addstep.getOperationCode(), businessUnitList, addstep.getPlanNumber(), addstep.getPlanRevision(), addstep.getOpcodeRevision());
            long stepOrder = 0;
            long stepOrderSub = 0;

            List<GRouteOperationSteps> initAddsteps = req.getInitOperationSteps();

            for(GRouteOperationSteps initAddstep : initAddsteps){
                if(initAddstep.getGRouteOperationStepsPk() == addstep.getGRouteOperationStepsPk()){
                    stepOrder = initAddstep.getStepOrder();
                    stepOrderSub = initAddstep.getStepOrderSub();
                    break;
                }
            }

            List<SnSpecInstructions> instructionList = new ArrayList<>();
            cloneSpecInstForCurrentOpStep(addstep, plan, origOperation, instructionList, newInstructionSnToOldInstructionMap, businessUnitList, routeCode.getRouteCode(), routeCode.getRouteNumber(), stepOrder, stepOrderSub);

            if (canClonePlanZeroSpecificInstAssociatedWithOpCode(origOperation)) {
                cloneSpecicInstForOpStepWithPlanZero(
                        addstep,
                        plan,
                        origOperation,
                        instructionList,
                        dataSegmentsOfPlanZeroInsts,
                        businessUnitList,
                        routeCode.getRouteCode(),
                        routeCode.getRouteNumber(),
                        stepOrder,
                        stepOrderSub);
            }

            if (!instructionList.isEmpty()) {
                operationDAO.saveObjectListOfOperationWithCapture(Collections.<Object>emptyList(), Collections.<GOperation>emptyList(), null, instructionList, Collections.<GRouteOperationSteps>emptyList(), new HashMap<>());
            }

            GOperation newop = new GOperation();
            GOperation existingOpCodeRecord = operationDAO.getOperation(addstep.getOperationCode(), req.getPlanNumber(), req.getPlanRevision(), businessUnitList);
            if("T".equals(origOperation.getCommonOperation())) {
                newop = null;
            } else {
                if (existingOpCodeRecord == null || "I".equals(existingOpCodeRecord.getRStatus())) {
                    newop = operationCodeService.cloneOperationCode(reqc);
                } else {
                    newop = existingOpCodeRecord;
                }
            }
            newOperationList.add(newop);
            
            GRouteOperationSteps newstep = new GRouteOperationSteps();
            copyProperties(addstep, newstep);
            newstep.setGRouteOperationStepsPk(0);
            newstep.setRouteCode(routeCode.getRouteCode());
            newstep.setRouteNumber(routeCode.getRouteNumber());
            newstep.setRouteRev(newRouteRev);
            newstep.setRoutingSequenceId(routeCode.getRoutingSequenceId());
            newstep.setPlanNumber(routeCode.getPlanNumber());
            newstep.setPlanRevision(routeCode.getPlanRevision());
            newstep.setMrpRouteRev(routeCode.getMrpRouteRev());
            newstep.setAlternate(routeCode.getAlternate());

            String key = addstep.getStepOrder() + "#" + addstep.getStepOrderSub();
            if (toDeleteStepsMap.get(key) != null) {
                newstep.setFromHost(toDeleteStepsMap.get(key));
            } else {
                newstep.setFromHost("F");
            }


            if (newop != null) {
                newstep.setOperationCode(newop.getOperationCode());
                newstep.setOpcodeRevision(newop.getRevision());
                newstep.setGOperationHistPk(newop.getGOperationHistPk());
            } else if (origOperation != null) {
                // newop appears null when operation is common, so operation is not cloned
                newstep.setOperationCode(origOperation.getOperationCode());
                newstep.setOpcodeRevision(origOperation.getRevision());
                newstep.setGOperationHistPk(origOperation.getGOperationHistPk());
            }
            
            gRouteOperationStepsDAO.saveOrUpdateGRouteOperationSteps(newstep, true);
        }
        
        routeCode.setRStatus("I");
        routeCode.setWhoModified(userInfo.getLoginId());
        routeCode.setDateModified(now);
        gRouteCodeDAO.saveOrUpdateRouteCode(routeCode, false);
        
        GRouteCode newRouteCode = new GRouteCode();
        copyProperties(routeCode, newRouteCode);
        newRouteCode.setGRouteCodePk(0);
        newRouteCode.setRStatus("A");
        newRouteCode.setRouteRev(newRouteRev);
        newRouteCode.setWhoModified(userInfo.getLoginId());
        newRouteCode.setDateModified(now);
        gRouteCodeDAO.saveOrUpdateRouteCode(newRouteCode, true);

        for (Map.Entry<Long, SnSpecInstructions> entry : newInstructionSnToOldInstructionMap.entrySet()) {
            SnSpecInstructions newInst = snSpecInstDAO.getSpecificInstructionDetails(entry.getKey(), req.getBusinessUnit(), null);
            if(newInst != null){
                updateSnInstructionsDataSegments(newInst, entry.getValue());
            }
        }

        updateDataSegmentsForPlanZeroInstructions(dataSegmentsOfPlanZeroInsts, req.getBusinessUnit());
        
        customDataCaptureService.copyOperationTimeLapseEventData(oldOperationList, newOperationList);
        
        response.setRouteCode(newRouteCode);
        response.setOperationSteps(gRouteCodeDAO.getRouteOperationDetail(newRouteCode.getRouteCode(), newRouteCode.getRouteRev(), newRouteCode.getRoutingSequenceId(), businessUnitList, newRouteCode.getRouteNumber(),
                newRouteCode.getPlanNumber(), newRouteCode.getPlanRevision(), newRouteCode.getMrpRouteRev(), newRouteCode.getAlternate()));
        
        return response;
    }
    
    public RoutingUpdateResponseDTO copyPlanRouteSteps(MfgPlanApplyRoutingStepsRequestDTO req, List<Object> saveObjectList, boolean fromUpdatePlan) throws SQLException, Throwable {
        RoutingUpdateResponseDTO response = new RoutingUpdateResponseDTO();
        List<GRouteOperationSteps> opSteps = req.getOperationSteps();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<String> buListWithoutParent = new ArrayList<>();
        buListWithoutParent.add(req.getBusinessUnit());
        GManufacturingPlan latestPlan = manufacturingPlanDAO.getLatestManufacturingPlanByPlanNumber(req.getPlanNumber(), buListWithoutParent);
        if(saveObjectList == null) {            
            saveObjectList = new ArrayList<>();
        }
        List<GOperation> oldOperationList = new ArrayList<>();
        List<GOperation> operationList = new ArrayList<>();
        long decrementRevision = (fromUpdatePlan ? 1 : 0);
        List<GRouteOperationSteps> steps = gRouteCodeDAO.getRouteOperationDetail(
                req.getRouteCode().getRouteCode(),
                req.getRouteCode().getRouteRev(),
                req.getRouteCode().getRoutingSequenceId(),
                businessUnitList,
                req.getRouteCode().getRouteNumber(),
                req.getRouteCode().getPlanNumber(),
                req.getRouteCode().getPlanRevision()- decrementRevision,
                req.getRouteCode().getMrpRouteRev(),
                req.getRouteCode().getAlternate());
        if(fromUpdatePlan) {
            opSteps = steps.stream().map(step -> step).collect(Collectors.toList());
            steps.clear();
        }
        List<SnSpecInstructions> instructionList = new ArrayList<>();
        //needed for the changing specInstSn when manufacturing plan is updated.
        Map<Long, Long> instructionListRelation = new HashMap<Long, Long>(); //<old specInstSN, new specInstSN>
        Set<String> operationsForWhichInstructionsCloned = new HashSet<>();
        Map<String, GOperation> updatedOperationByStep = new HashMap<>();
        List<GRouteOperationSteps> operationStepsToSave = new ArrayList<>();

        List<List<GUiCustomRecords> > captureList = new ArrayList<>();
        for (GRouteOperationSteps step : opSteps) {
            String stepKey = step.getStepOrder() + "#" + step.getStepOrderSub() + "#" + step.getOperationCode();
            if(!isRouteOperationStepDuplicate(step, steps)) {
                boolean continueClone = true;
                GOperation origOperation = operationDAO.getOperationByHist(step.getGOperationHistPk());
                if(origOperation == null) {
                    continue;
                }
                if(!"T".equals(origOperation.getCommonOperation())) {
                    for (GOperation op : oldOperationList) {
                        if (Objects.equals(op.getPlanNumber(), req.getPlanNumber())
                                && (op.getOperationCode() == null ? step.getOperationCode() == null : op.getOperationCode().equals(step.getOperationCode()))
                                && Objects.equals(op.getPlanRevision(), req.getPlanRevision())) {
                            step.setOpcodeRevision(op.getRevision());
                            step.setGRouteOperationStepsPk(0); // not necessary
                            step.setPlanNumber(req.getPlanNumber());
                            step.setPlanRevision(req.getPlanRevision());
                            if (op.getGOperationHistPk() != null && op.getGOperationHistPk() != 0) {
                                step.setGOperationHistPk(op.getGOperationHistPk());
                            } else {
                                updatedOperationByStep.put(stepKey, op);
                            }
                            steps.add(step);
                            continueClone = false;
                        }
                    }
                }
                if(!continueClone) {
                    continue;
                }
                List<GUiCustomRecords> customRecords = new ArrayList<>();
                GOperation gOp = null;
                if(!"T".equals(origOperation.getCommonOperation())) {
                    gOp = operationDAO.cloneOperationCodeForPlan(step, businessUnitList,
                        req.getPlanNumber(), req.getPlanRevision(), userInfo.getLoginId(),
                        true, saveObjectList, customRecords);
                } else {
                    step.setGOperationHistPk(origOperation.getGOperationHistPk());
                    step.setOpcodeRevision(origOperation.getRevision());
                }
                if(gOp != null) {
                    oldOperationList.add(gOp);
                    if(!operationsForWhichInstructionsCloned.contains(step.getOperationCode())) {
                        operationsForWhichInstructionsCloned.add(step.getOperationCode());
                        List<SnSpecInstructions> instructions = gRouteCodeDAO.getSnSpecInstForOperationAndPlan(step.getOperationCode(),
                                latestPlan.getPartNumber(), latestPlan.getPartRevision(), latestPlan.getPlanNumber(), latestPlan.getPlanRevision(), businessUnitList);
                        for(SnSpecInstructions instruction:instructions) {
                            instruction.setOperationCode(gOp.getOperationCode());
                            if(instructionListRelation.containsKey(instruction.getSpecInstSn())) {
                                // might not come here because of the operationsForWhichInstructionsCloned check
                                // an instruction will be cloned only once,
                                // otherwise updateSnInstructionsDataSegments will not work properly
                                continue;
                            }
                            ZNextId zNextIdStepSN = gRouteCodeDAO.getNext("SN_SPEC_INSTRUCTIONS", instruction.getBusinessUnit(), "SPEC_INST_SN");
                            instructionListRelation.put(instruction.getSpecInstSn(), zNextIdStepSN.getNextId());
                            instruction.setSpecInstSn(zNextIdStepSN.getNextId());
                            instruction.setSnSpecInstructionsPk(0);
                            instruction.setSpecInstRev(1);
                            instruction.setPlanNumber(req.getPlanNumber());
                            instruction.setPlanRevision(req.getPlanRevision());
                            instruction.setPlanApprovalStatus("NEW");
                            instruction.setWhoModified(userInfo.getLoginId());
                            instruction.setDateModified(dateUtils.getCurrentDBDate());
                            instruction.setRecordChanged("F");
                            instructionList.add(instruction);
                        }
                    }
                    
                    step.setOperationCode(gOp.getOperationCode());
                    step.setOpcodeRevision(gOp.getRevision());
                    step.setPlanNumber(req.getPlanNumber());
                    step.setPlanRevision(req.getPlanRevision());
                    
                    step.setGRouteOperationStepsPk(0); // not necessary
                    
                    steps.add(step);
                    if(gOp.getGOperationHistPk() == null || gOp.getGOperationHistPk() == 0) {
                        operationList.add(gOp);
                        updatedOperationByStep.put(stepKey, gOp);
                        captureList.add(customRecords);
                    }
                } else {
                    //need to bring instructions if plan specific 
//                    List<SnSpecInstructions> instructions = gRouteCodeDAO.getSnSpecInstForOperationAndPlan(step.getOperationCode(),
//                            latestPlan.getPartNumber(), latestPlan.getPartRevision(), latestPlan.getPlanNumber(), latestPlan.getPlanRevision(), businessUnitList);

                    if(!operationsForWhichInstructionsCloned.contains(step.getOperationCode())) {
                        operationsForWhichInstructionsCloned.add(step.getOperationCode());
                        GetSpecificInstructiosForPlanResponseDTO specificInstResponse = new GetSpecificInstructiosForPlanResponseDTO();
                        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(latestPlan.getBusinessUnit());
                        specificInstResponse.setSpecificInstructionList(manufacturingPlanDAO.getSpecificInstructionsWithNoWorkOrderForPlan(latestPlan.getPlanNumber(),
                                latestPlan.getPlanRevision(), buList));
                        for (SnSpecInstructions instruction : specificInstResponse.getSpecificInstructionList()) {
                            if (instruction.getOperationCode().equals(step.getOperationCode()) && instruction.getPlanNumber() != null && instruction.getPlanNumber() != 0
                                    && !instructionListRelation.containsKey(instruction.getSpecInstSn())) {
                                instruction.setOperationCode(step.getOperationCode());
                                ZNextId zNextIdStepSN = gRouteCodeDAO.getNext("SN_SPEC_INSTRUCTIONS", instruction.getBusinessUnit(), "SPEC_INST_SN");
                                instructionListRelation.put(instruction.getSpecInstSn(), zNextIdStepSN.getNextId());
                                instruction.setSpecInstSn(zNextIdStepSN.getNextId());
                                instruction.setSnSpecInstructionsPk(0);
                                instruction.setSpecInstRev(1);
                                instruction.setPlanNumber(req.getPlanNumber());
                                instruction.setPlanRevision(req.getPlanRevision());
                                instruction.setPlanApprovalStatus("NEW");
                                instruction.setRecordChanged("F");
                                instruction.setWhoModified(userInfo.getLoginId());
                                instruction.setDateModified(dateUtils.getCurrentDBDate());
                                instructionList.add(instruction);
                            }
                        }
                    }
                    step.setGRouteOperationStepsPk(0); // not necessary
                    step.setPlanNumber(req.getPlanNumber());
                    step.setPlanRevision(req.getPlanRevision());
                    steps.add(step);
                }
            }
        }


        RoutingUpdateRequestDTO applyReqDto = new RoutingUpdateRequestDTO();
        applyReqDto.setIsNew(false);
        applyReqDto.setOperationSteps(steps);
        applyReqDto.setRouteCode(req.getRouteCode());
        applyReqDto.setBusinessUnit(req.getBusinessUnit());
        GRouteCode routeNew = routingCodeService.getSaveObjectListForApplyRouteUpdates(applyReqDto, saveObjectList, operationStepsToSave, false);
        //getting specific instructions prier to approving
        GetSpecificInstructiosForPlanResponseDTO specificInstResponse = new GetSpecificInstructiosForPlanResponseDTO();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(latestPlan.getBusinessUnit());
        specificInstResponse.setSpecificInstructionList(manufacturingPlanDAO.getSpecificInstructionsWithNoWorkOrderForPlan(latestPlan.getPlanNumber(),
                latestPlan.getPlanRevision(), buList));

        if (!operationList.isEmpty()) {
            saveObjectList.add(updateChangeEventForAll(req.getPlanNumber(), req.getPlanRevision(), businessUnitList, "O", "NEW"));
        }
        if (!instructionList.isEmpty()) {
            saveObjectList.add(updateChangeEventForAll(req.getPlanNumber(), req.getPlanRevision(), businessUnitList, "S", "NEW"));
        }

        saveObjectList.removeAll(Collections.singleton(null));

        operationDAO.saveObjectListOfOperationWithCapture(saveObjectList, operationList, captureList, instructionList, operationStepsToSave, updatedOperationByStep);
        convertMockDataToCloneDataSegmentForOperation(captureList, operationList);
        operationDAO.saveOrUpdate(updateChangeEventForRouting(routeNew, routeNew.getPlanNumber(), routeNew.getPlanRevision(), businessUnitList));
        
        response.setRouteCode(gRouteCodeDAO.getRouteCodeDetail(routeNew.getRouteCode(), routeNew.getRouteRev(), routeNew.getRoutingSequenceId(), businessUnitList, "A",
                routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getMrpRouteRev(), routeNew.getAlternate()));
        response.setOperationSteps(gRouteCodeDAO.getRouteOperationDetail(routeNew.getRouteCode(), routeNew.getRouteRev(), routeNew.getRoutingSequenceId(), businessUnitList, routeNew.getRouteNumber(),
                routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getMrpRouteRev(), routeNew.getAlternate()));
        
        //updating custom data element relation that were moved to approved
        if(specificInstResponse != null && instructionListRelation != null
                && specificInstResponse.getSpecificInstructionList() != null
                && specificInstResponse.getSpecificInstructionList().size() > 0) {
            List<SnSpecInstructions> specInstructionsForPlan = specificInstResponse.getSpecificInstructionList();
            for(SnSpecInstructions specInstRecord : specInstructionsForPlan) {
                if(instructionListRelation.containsKey(specInstRecord.getSpecInstSn())) {
                    //update datasegments
                    SnSpecInstructions newInst = snSpecInstDAO.getSpecificInstructionDetails(instructionListRelation.get(specInstRecord.getSpecInstSn()), specInstRecord.getBusinessUnit(), null);
                    if (newInst != null) {
                        updateSnInstructionsDataSegments(newInst, specInstRecord);
                    }
                }
            }
        }
        return response;
    }
    
    private boolean isRouteOperationStepDuplicate(GRouteOperationSteps routeStep, List<GRouteOperationSteps> woSteps){
        boolean result = false;
        for (GRouteOperationSteps woStep : woSteps) {
            if (woStep.getStepOrder() == routeStep.getStepOrder() && woStep.getStepOrderSub() == routeStep.getStepOrderSub()) {
                result = true;
                break;
            }
        }
        return result;
    }
    
    public RoutingUpdateResponseDTO removeRoutingFromPlan(MfgPlanApplyRoutingStepsRequestDTO req) throws SQLException {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        RoutingUpdateResponseDTO response = new RoutingUpdateResponseDTO();
        List<Object> saveObjectList = new ArrayList<>();
        GRouteCode routeCode = gRouteCodeDAO.getRouteCodeByManufacturingPlan(req.getPlanNumber(), req.getPlanRevision(), businessUnitList);
        long planNumber = routeCode.getPlanNumber();
        long planRevision = routeCode.getPlanRevision();
        routeCode.setRStatus("I");
        List<GOperation> operationList = operationDAO.getOperationCodeListByPlanNumber(null,businessUnitList,req.getPlanNumber(), req.getPlanRevision());
        for(GOperation op: operationList) {
            op.setRStatus("I");
            saveObjectList.add(op);
        }
        List<SnSpecInstructions> instructionList = gRouteCodeDAO.getSnSpecInstructionByPlan(businessUnitList,req.getPlanNumber(), req.getPlanRevision());
        for(SnSpecInstructions inst: instructionList) {
            inst.setRStatus("I");
            saveObjectList.add(inst);
        }
        
        List<GRouteOperationSteps> steps = gRouteCodeDAO.getRouteOperationDetail(
                routeCode.getRouteCode(),
                routeCode.getRouteRev(),
                routeCode.getRoutingSequenceId(),
                businessUnitList,
                routeCode.getRouteNumber(),
                planNumber,
                planRevision,
                routeCode.getMrpRouteRev(),
                routeCode.getAlternate());
        // TODO: for each step remove plan number and revision
        RoutingUpdateRequestDTO applyReqDto = new RoutingUpdateRequestDTO();
        applyReqDto.setIsNew(false);
        applyReqDto.setOperationSteps(steps);
        applyReqDto.setRouteCode(routeCode);
        applyReqDto.setBusinessUnit(req.getBusinessUnit());
        List<GRouteOperationSteps> updatedOperationSteps = new ArrayList<>();
        routingCodeService.getSaveObjectListForApplyRouteUpdates(applyReqDto, saveObjectList, updatedOperationSteps, false);
        saveObjectList.addAll(updatedOperationSteps);
        gRouteCodeDAO.saveOrUpdateObjects(saveObjectList);
        
        response.setRouteCode(gRouteCodeDAO.getRouteCodeDetail(routeCode.getRouteCode(), routeCode.getRouteRev(), routeCode.getRoutingSequenceId(), businessUnitList, "A",
                routeCode.getPlanNumber(), routeCode.getPlanRevision(), routeCode.getMrpRouteRev(), routeCode.getAlternate()));
        
        return response;
    }
    
    public SaveUpdateManufacturingPlanResponseDTO updateManufacturingPlan(MfgPlanApplyRoutingStepsRequestDTO req) throws SQLException, Throwable {
        SaveUpdateManufacturingPlanResponseDTO response = new SaveUpdateManufacturingPlanResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<String> buListWithoutParent = new ArrayList<>();
        buListWithoutParent.add(req.getBusinessUnit());
        GManufacturingPlan latestPlan = manufacturingPlanDAO.getLatestManufacturingPlanByPlanNumber(req.getPlanNumber(), buListWithoutParent);
        if(latestPlan.getPlanRevision() == req.getPlanRevision() && "APPROVED".equals(latestPlan.getPlanApprovalStatus())) {
            List<Object> saveObjectList = new ArrayList<>();
            latestPlan.setPlanRevision(latestPlan.getPlanRevision() + 1);
            latestPlan.setPlanApprovalStatus("NEW");
            latestPlan.setPriorPlanOnHold("T");
            latestPlan.setAuditRevision(latestPlan.getAuditRevision() + 1);
            latestPlan.setDateModified(dateUtils.getCurrentDBDate());
            latestPlan.setWhoModified(userInfo.getLoginId());
            latestPlan.setgManufacturingPlanPk(0);
            latestPlan.setChangeCommentsMtsn(0);
            latestPlan.setChangeCommentsAttachmentGrp(0);
            
            GManufacturingPlanAudit audit = new GManufacturingPlanAudit();
            saveObjectList.add(latestPlan);
            BeanUtils.copyProperties(latestPlan, audit);
            saveObjectList.add(audit);
            
            GManufacturingChangeRecord manufacturingChangeRecord = new GManufacturingChangeRecord();
            manufacturingChangeRecord.setBusinessUnit(latestPlan.getBusinessUnit());
            manufacturingChangeRecord.setChanged("F");
            manufacturingChangeRecord.setPlanRevision(latestPlan.getPlanRevision());
            manufacturingChangeRecord.setPlanNumber(latestPlan.getPlanNumber());

            GManufacturingChangeRecord manufacturingChangeRecordToSave = new GManufacturingChangeRecord();

            //For Routing
            copyProperties(manufacturingChangeRecord, manufacturingChangeRecordToSave);
            manufacturingChangeRecordToSave.setChangeEvent("R");
            saveObjectList.add(manufacturingChangeRecordToSave);

            //For Specific Instruction
            manufacturingChangeRecordToSave = new GManufacturingChangeRecord();
            copyProperties(manufacturingChangeRecord, manufacturingChangeRecordToSave);
            manufacturingChangeRecordToSave.setChangeEvent("S");
            saveObjectList.add(manufacturingChangeRecordToSave);

            //For Operation Code
            manufacturingChangeRecordToSave = new GManufacturingChangeRecord();
            copyProperties(manufacturingChangeRecord, manufacturingChangeRecordToSave);
            manufacturingChangeRecordToSave.setChangeEvent("O");
            saveObjectList.add(manufacturingChangeRecordToSave);
            
            GRouteCode routeCode = gRouteCodeDAO.getRouteCodeByManufacturingPlan(req.getPlanNumber(), req.getPlanRevision(), businessUnitList);
            if(routeCode != null) {
                routeCode.setPlanNumber(latestPlan.getPlanNumber());
                routeCode.setPlanRevision(latestPlan.getPlanRevision());
                routeCode.setPlanApprovalStatus("NEW");
                req.setRouteCode(routeCode);
                req.setPlanRevision(latestPlan.getPlanRevision());
                copyPlanRouteSteps(req, saveObjectList, true);
            } else {
                gRouteCodeDAO.saveOrUpdateObjects(saveObjectList);
            }
        }
        response.setManufacturingPlan(manufacturingPlanDAO.getLatestManufacturingPlan(req.getPlanNumber(), req.getBusinessUnit(), businessUnitList));
        return response;
    }
    
    public GManufacturingChangeRecord updateChangeEventForRouting(GRouteCode routeCode, Long planNumber, Long planRevision, List<String> businessUnitList) throws SQLException {
        return updateChangeEventForAll(planNumber, planRevision, businessUnitList, "R", routeCode.getPlanApprovalStatus());
    }
    
    public GManufacturingChangeRecord updateChangeEventForAll(Long planNumber, Long planRevision, List<String> businessUnitList, String changeType, String status) throws SQLException {
        List<GManufacturingChangeRecord> changeRecordList = manufacturingPlanDAO.getSummaryChangeEventRecord(
                planNumber, 
                planRevision, 
                businessUnitList, 
                changeType);
        GManufacturingChangeRecord changeRecord = null;
        if(changeRecordList != null && changeRecordList.size() > 0) {
            changeRecord = changeRecordList.get(0);
            changeRecord.setApprovalStatus(status);
            changeRecord.setDateModified(dateUtils.getCurrentDBDate());
            changeRecord.setWhoModified(userInfo.getLoginId());
            changeRecord.setChanged("T");
        }
        
        return changeRecord;
    }

    public GManufacturingChangeRecord updateChangeEventForAll(Session session, Long planNumber, Long planRevision, List<String> businessUnitList, String changeType, String status) throws SQLException {
        List<GManufacturingChangeRecord> changeRecordList = manufacturingPlanDAO.getSummaryChangeEventRecord(
                session,
                planNumber,
                planRevision,
                businessUnitList,
                changeType);
        GManufacturingChangeRecord changeRecord = null;
        if(changeRecordList != null && changeRecordList.size() > 0) {
            changeRecord = changeRecordList.get(0);
            changeRecord.setApprovalStatus(status);
            changeRecord.setDateModified(dateUtils.getCurrentDBDate());
            changeRecord.setWhoModified(userInfo.getLoginId());
            changeRecord.setChanged("T");
        }

        return changeRecord;
    }
    
    public SaveUpdateManufacturingPlanResponseDTO saveUpdateManufacturingPlan(SaveUpdateManufacturingPlanRequestDTO request) throws SQLException, InvalidParameterException, IOException {
        SaveUpdateManufacturingPlanResponseDTO response = new SaveUpdateManufacturingPlanResponseDTO();
        GManufacturingPlan manufacturinPlan = request.getManufacturingPlan();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        if(manufacturinPlan != null) {
            String errorMessage = manufacturingPlanValidationCheck(request, businessUnitList);
            if(isNullorEmpty(errorMessage)) {
                List<Object> additionalObjectsToSave = new ArrayList();
                if(manufacturinPlan.getgManufacturingPlanPk() == 0) {
                    manufacturinPlan.setPlanNumber(manufacturingPlanDAO.getNextManufacturingPlanNumber(userInfo.getBusinessUnit()));
                    manufacturinPlan.setAuditRevision(1);
                    manufacturinPlan.setPlanRevision(1);
                    manufacturinPlan.setPlanApprovalStatus("NEW");
                    
                    GItemMasterExt itemMasterExt = itemDAO.getItemMasterExt(manufacturinPlan.getPartNumber(), businessUnitList);
                    if(itemMasterExt == null) {
                        itemMasterExt = new GItemMasterExt();
                        GItemMaster itemMaster = itemDAO.getItemMaster(manufacturinPlan.getPartNumber(), businessUnitList);
                        if(itemMaster != null) {
                            copyProperties(itemMaster, itemMasterExt);
                        }
                    }
                    if(!isNullorEmpty(request.getPlanningApprovalType()) || isNullorEmpty(itemMasterExt.getManufacturingPlanRequired()) || itemMasterExt.getManufacturingPlanRequired().equals("F") || isNullorEmpty(itemMasterExt.getPlanningApprovalType())) {
                        itemMasterExt.setManufacturingPlanRequired("T");
                        itemMasterExt.setPlanningApprovalType(request.getPlanningApprovalType());
                        additionalObjectsToSave.add(itemMasterExt);
                    }
                    manufacturinPlan.setPlanningApprovalType(itemMasterExt.getPlanningApprovalType());
      
                    
                    GManufacturingChangeRecord manufacturingChangeRecord = new GManufacturingChangeRecord();
                    manufacturingChangeRecord.setBusinessUnit(manufacturinPlan.getBusinessUnit());
                    manufacturingChangeRecord.setChanged("F");
                    manufacturingChangeRecord.setPlanRevision(1);
                    manufacturingChangeRecord.setPlanNumber(manufacturinPlan.getPlanNumber());
                    
                    GManufacturingChangeRecord manufacturingChangeRecordToSave = new GManufacturingChangeRecord();
                    
                    //For Routing
                    copyProperties(manufacturingChangeRecord, manufacturingChangeRecordToSave);
                    manufacturingChangeRecordToSave.setChangeEvent("R");
                    additionalObjectsToSave.add(manufacturingChangeRecordToSave);
                    
                    //For Specific Instruction
                    manufacturingChangeRecordToSave = new GManufacturingChangeRecord();
                    copyProperties(manufacturingChangeRecord, manufacturingChangeRecordToSave);
                    manufacturingChangeRecordToSave.setChangeEvent("S");
                    additionalObjectsToSave.add(manufacturingChangeRecordToSave);
                    
                    //For Operation Code
                    manufacturingChangeRecordToSave = new GManufacturingChangeRecord();
                    copyProperties(manufacturingChangeRecord, manufacturingChangeRecordToSave);
                    manufacturingChangeRecordToSave.setChangeEvent("O");
                    additionalObjectsToSave.add(manufacturingChangeRecordToSave);
                    
                } else {
                    manufacturinPlan.setAuditRevision(manufacturinPlan.getAuditRevision() + 1);
                }

                if(request.isChangeCommentsUpdated()) {
                    manufacturinPlan.setChangeCommentsMtsn(memoService.saveMemoHtml("G", manufacturinPlan.getBusinessUnit(), request.getChangeCommentsText(), manufacturinPlan.getChangeCommentsMtsn(), false));
                }
                if(request.isPlanCommentsUpdated()) {
                    manufacturinPlan.setPlanCommentsMtsn(memoService.saveMemoHtml("G", manufacturinPlan.getBusinessUnit(), request.getPlanCommentsText(), manufacturinPlan.getPlanCommentsMtsn(), false));
                }

                manufacturinPlan.setWhoModified(userInfo.getLoginId());
                manufacturinPlan.setDateModified(dateUtils.getCurrentDBDate());

                manufacturingPlanDAO.saveOrUpdateManufacturingPlan(manufacturinPlan, additionalObjectsToSave);
                response.setManufacturingPlan(manufacturingPlanDAO.getLatestManufacturingPlan(manufacturinPlan.getPlanNumber(), manufacturinPlan.getBusinessUnit(), businessUnitList));
            } else {
                response.setMessage(errorMessage);
            }
        }
        
        return response;
    }
    
    private String manufacturingPlanValidationCheck(SaveUpdateManufacturingPlanRequestDTO request, List<String> businessUnitList) {
        String errorMessage = null;
        GManufacturingPlan manufacturingPlan = request.getManufacturingPlan();
        GItemMaster validPartNumber = itemDAO.getItemMaster(manufacturingPlan.getPartNumber(), businessUnitList);
        if(validPartNumber == null) {
            errorMessage = "ENTER_VALID_PART_NUMBER";
        }
        
        if (isNullorEmpty(manufacturingPlan.getMrpRouteRev())) {
            errorMessage = "ENTER_MRP_REVISION";
        }

        if(isNullorEmpty(errorMessage) && "A".equals(manufacturingPlan.getrStatus())) { // TWJ-1511: Allow deletion of duplication records
            List<GManufacturingPlan> plansWithSimilarHeader = manufacturingPlanDAO.getManufacturingPlans(
                    null,
                    null,
                    manufacturingPlan.getPartNumber(),
                    manufacturingPlan.getPartRevision(),
                    manufacturingPlan.getMrpRouteRev(),
                    manufacturingPlan.getAlternate(),
                    "A",
                    businessUnitList);
            boolean duplicatePlanExists = false;
            for(GManufacturingPlan similarPlan: plansWithSimilarHeader) {
                if(similarPlan.getPlanNumber() != manufacturingPlan.getPlanNumber()) {
                    duplicatePlanExists = true;
                     break;
                }
            }
            if (duplicatePlanExists) {
                if(request.isActivateOrInactivate()) {
                    errorMessage = "CANNOT_REACTIVATE_MFG_PLAN";
                } else {
                    errorMessage = "DUPLICATE_MANUFACTURING_PLAN";
                }
            }
            
        }
        
        if(isNullorEmpty(errorMessage) && (request.getManufacturingPlan().getPlanNumber() == 0) && !request.isSetManufacturingPlanRequired()) {
            GItemMasterExt itemMasterExt = itemDAO.getItemMasterExt(manufacturingPlan.getPartNumber(), businessUnitList);
            
            if(itemMasterExt == null || isNullorEmpty(itemMasterExt.getManufacturingPlanRequired()) || itemMasterExt.getManufacturingPlanRequired().equals("F") || isNullorEmpty(itemMasterExt.getPlanningApprovalType())) {
                errorMessage = "MANUFACTURING_PLAN_REQUIRED";
            }
        }
        
        return errorMessage;
    }
    
    public ManufacturingPlanListResponseDTO getManufacturingPlanList(ManufacturingPlanListRequestDTO req) throws Exception {
        ManufacturingPlanListResponseDTO response = new ManufacturingPlanListResponseDTO();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(req.getBusinessUnit());
        response.setManufacturingPlanList(manufacturingPlanDAO.getManufacturingPlans(req.getPlanNumber(), req.getPlanRevision(), req.getPartNumber(), req.getPartRevision(), req.getMrbRevision(), req.getAlternate(), req.getrStatus(), businessUnitList));
        return response;
    }
    
    public ManufacturingPlanQueryListResponseDTO getManufacturingPlanQueryList(QueryRequestDTO request) throws Throwable {
        ManufacturingPlanQueryListResponseDTO response = new ManufacturingPlanQueryListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());
        List<ManufacturingPlanDTO> manufacturinPlanList = manufacturingPlanDAO.getManufacturingPlanQueryList(qOptions, request.getrStatus(), userInfo.getBusinessUnit(), businessUnitList, request.getRadioChoice());
        response.setManufacturingPlanList(manufacturinPlanList);
        return response;
    }
    
    public CancelManufacturingaPlanResponseDTO cancelManufacturingPlanRevision(CancelManufacturingaPlanRequestDTO request) throws SQLException {
        CancelManufacturingaPlanResponseDTO response = new CancelManufacturingaPlanResponseDTO();
        GManufacturingPlan manufacturingPlanToCancel = request.getManufacturingPlan();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        if(manufacturingPlanToCancel != null) {
            
            List<Object> objectsToDelete = new ArrayList();
            List<Object> objectsToSaveOrUpdate = new ArrayList();
            List<GOperation> operationToInactive = new ArrayList();
            
            List<GManufacturingPlanAudit> manufacturingPlanAuditList = manufacturingPlanDAO.getManufacturingPlanAuditList(
                    manufacturingPlanToCancel.getPlanNumber(),
                    manufacturingPlanToCancel.getPlanRevision(),
                    manufacturingPlanToCancel.getBusinessUnit());

            objectsToDelete.add(manufacturingPlanToCancel);
            objectsToDelete.addAll(manufacturingPlanAuditList);
            
            //RouteCode
            GRouteCode routeCodeToInactive = gRouteCodeDAO.getRouteCodeByManufacturingPlan(
                    manufacturingPlanToCancel.getPlanNumber(),
                    manufacturingPlanToCancel.getPlanRevision(),
                    businessUnitList);
            
            if(routeCodeToInactive != null) {
                List<GOperation> operationRecordsToDelete = operationDAO.getOperationListByPlanNumber(manufacturingPlanToCancel.getPlanNumber(),
                    manufacturingPlanToCancel.getPlanRevision(),
                    businessUnitList);
                
                List<GOperationHist> operationHistRecordsToDelete = operationDAO.getOperationHistListByPlanNumber(manufacturingPlanToCancel.getPlanNumber(),
                    manufacturingPlanToCancel.getPlanRevision(),
                    businessUnitList);
                if(operationHistRecordsToDelete != null && !operationHistRecordsToDelete.isEmpty()) {
                    objectsToDelete.addAll(operationHistRecordsToDelete);
                }
                if(operationRecordsToDelete != null && !operationRecordsToDelete.isEmpty()) {
                    objectsToDelete.addAll(operationRecordsToDelete);
                    List<GOperationExt> operationExtRecordsToDelete = new ArrayList();
                    for(GOperation gOp : operationRecordsToDelete) {
                        deleteOperationRelations(gOp, objectsToDelete, businessUnitList);
                        List<GOperationExt> gOpExtRecs = operationDAO.getAllOperationCodeExtensionRecordsForPlan(gOp);
                        if(gOpExtRecs != null && !gOpExtRecs.isEmpty()) {
                            operationExtRecordsToDelete.addAll(gOpExtRecs);
                        }
                    }
                    objectsToDelete.addAll(operationExtRecordsToDelete);
                }
                  
                List<GRouteOperationSteps> stepsToInactive = gRouteCodeDAO.getRouteOperationDetail(
                        routeCodeToInactive.getRouteCode(),
                        null, // giving routeRev will just remove the steps related to current route revision, but route revision might get changed several times for a single plan revision
                        routeCodeToInactive.getRoutingSequenceId(),
                        businessUnitList,
                        routeCodeToInactive.getRouteNumber(),
                        routeCodeToInactive.getPlanNumber(),
                        routeCodeToInactive.getPlanRevision(),
                        routeCodeToInactive.getMrpRouteRev(),
                        routeCodeToInactive.getAlternate());
                
                if(stepsToInactive != null) {
                    objectsToDelete.addAll(stepsToInactive);
                }

                List<GRouteCode> routeCodeToDelete = gRouteCodeDAO.getRouteCodeListByManufacturingPlan(
                        routeCodeToInactive.getRouteCode(),
                        manufacturingPlanToCancel.getPlanNumber(),
                        manufacturingPlanToCancel.getPlanRevision(),
                        businessUnitList);
                
                if(routeCodeToDelete != null) {
                    objectsToDelete.addAll(routeCodeToDelete);
                }
            }
            
            //Specific Instruction
            List<SnSpecInstructions> specificInstructionToDelete = gRouteCodeDAO.getSnSpecInstructionByPlan(
                    businessUnitList,
                    manufacturingPlanToCancel.getPlanNumber(),
                    manufacturingPlanToCancel.getPlanRevision());
            
            if(specificInstructionToDelete != null && specificInstructionToDelete.size() > 0) {
                objectsToDelete.addAll(specificInstructionToDelete);
            }

            //Specific Instruction
            List<SnSpecInstructionsExt> specificInstructionExtToDelete = gRouteCodeDAO.getSnSpecInstructionExtByPlan(
                    businessUnitList,
                    manufacturingPlanToCancel.getPlanNumber(),
                    manufacturingPlanToCancel.getPlanRevision());

            if(specificInstructionExtToDelete != null && specificInstructionExtToDelete.size() > 0) {
                objectsToDelete.addAll(specificInstructionExtToDelete);
            }
            
            List<GManufacturingChangeRecord> manufacturingChangeRecordToDelete = new ArrayList<>();
            manufacturingChangeRecordToDelete.addAll(manufacturingPlanDAO.getSummaryChangeEventRecord(manufacturingPlanToCancel.getPlanNumber(), manufacturingPlanToCancel.getPlanRevision(), businessUnitList, ""));
            objectsToDelete.addAll(manufacturingChangeRecordToDelete);
            //Specific Instruction
            
            manufacturingPlanDAO.cancelManufacturingPlanRevision(objectsToSaveOrUpdate, objectsToDelete, operationToInactive);
            response.setManufacturingPlan(manufacturingPlanDAO.getLatestManufacturingPlan(manufacturingPlanToCancel.getPlanNumber(), manufacturingPlanToCancel.getBusinessUnit(), businessUnitList));

            SFEFindWorkOrderRequestDTO workOrderDTORequest = new SFEFindWorkOrderRequestDTO();
            workOrderDTORequest.setPartNumber(request.getManufacturingPlan().getPartNumber());
            workOrderDTORequest.setPartRevision(request.getManufacturingPlan().getPartRevision());
            workOrderDTORequest.setExcludeWorkOrderOpSteps(true);
            workOrderDTORequest.setAlternate(request.getManufacturingPlan().getAlternate());
            List<String> workOrders = shopFloorService.findWorkOrderList(workOrderDTORequest).getList()
                    .stream().map(SFEWorkOrderDTO::getWorkOrder).collect(Collectors.toList());
            if(workOrders != null && workOrders.size() > 0) {
                updateWorkOrderWithRouting(request.getManufacturingPlan(), workOrders, request.getBusinessUnit());
                response.setWorkOrderList(workOrders);
            }
        }
        
        return response;
    }
    
    public ApplyPriorManufacturingPlanResponseDTO applyPriorReleasedManufacturingPlan(ApplyPriorManufacturingPlanRequestDTO request) throws SQLException {
        ApplyPriorManufacturingPlanResponseDTO response = new ApplyPriorManufacturingPlanResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GManufacturingPlan currentPlan = request.getManufacturingPlan();
        GManufacturingPlan priorPlan = manufacturingPlanDAO.getManufacturingPlan(currentPlan.getPlanNumber(),
                currentPlan.getPlanRevision() - 1,
                businessUnitList,
                "APPROVED");

        if(priorPlan != null) {
            List<GWorkOrders> workOrders = workOrderDAO.getWorkOrders(request.getWorkOrders(), "A", businessUnitList);
            
            GRouteCode priorPlanRouteCode = gRouteCodeDAO.getLatestRouteCodeByManufacturingPlan(
                    priorPlan.getPlanNumber(),
                    priorPlan.getPlanRevision(),
                    businessUnitList, "A");
            
            if(workOrders != null && workOrders.size() > 0 && priorPlanRouteCode != null) {
                List<Object> objectsToSaveOrUpdate = new ArrayList();
                List<GRouteOperationSteps> priorRouteSteps = gRouteCodeDAO.getRouteOperationDetail(
                        priorPlanRouteCode.getRouteCode(),
                        priorPlanRouteCode.getRouteRev(),
                        priorPlanRouteCode.getRoutingSequenceId(),
                        businessUnitList,
                        priorPlanRouteCode.getRouteNumber(),
                        priorPlanRouteCode.getPlanNumber(),
                        priorPlanRouteCode.getPlanRevision(),
                        priorPlanRouteCode.getMrpRouteRev(),
                        priorPlanRouteCode.getAlternate());
                
                for(GWorkOrders workOrder : workOrders) {

                    Map<String, Long> opStepToGroupIdMap = new HashMap<>();
                    populateOpStepToGroupIdMapFromWo(workOrder, opStepToGroupIdMap);

                    workOrder.setTemplateRouteCodeUsed(priorPlanRouteCode.getRouteCode());
                    workOrder.setTemplateRouteRevUsed(priorPlanRouteCode.getRouteRev());
                    workOrder.setTemplateRouteNumberUsed(priorPlanRouteCode.getRouteNumber());
                    
                    //WR-2019-MFG-PLAN-0022.32
                    //TODO: Need to get confirmation from badri for From Host
                    workOrder.setHostLastImportDate(priorPlanRouteCode.getHostLastImportDate());
                    workOrder.setHostMrpType(priorPlanRouteCode.getHostMrpType());
                    workOrder.setHostOrganization(priorPlanRouteCode.getHostOrganization());
                    //TODO:From Host
                    
                    workOrder.setMrpRouteRev(priorPlanRouteCode.getMrpRouteRev());
                    workOrder.setRouteReleased(priorPlanRouteCode.getRouteReleased());
                    workOrder.setRouteType(priorPlanRouteCode.getRouteType());
                    workOrder.setWhoModifiedRouting(priorPlanRouteCode.getWhoModified());
                    workOrder.setDateModifiedRouting(priorPlanRouteCode.getDateModified());
                    workOrder.setPlanNumber(priorPlan.getPlanNumber());
                    workOrder.setPlanRevision(priorPlan.getPlanRevision());
                    
                    objectsToSaveOrUpdate.add(workOrder);
                    
                    for(GRouteOperationSteps operationStep : priorRouteSteps) {
                        GWorkOrderOperationSteps workOrderOperationSteps = new GWorkOrderOperationSteps();
                        BeanUtils.copyProperties(operationStep, workOrderOperationSteps);
                        workOrderOperationSteps.setWhoModifiedStep(userInfo.getLoginId());
                        workOrderOperationSteps.setDateModifiedStep(dateUtils.getCurrentDBDate());

                        // Not Nullable fields
                        ZNextId zNextIdStepSN = workOrderOperationStepsDAO.getNext("G_WORK_ORDER_OPERATION_STEPS", workOrderOperationSteps.getBusinessUnit(), "STEP_SN");
                        workOrderOperationSteps.setStepSn(zNextIdStepSN.getNextId());

                        setStepGroupId(workOrderOperationSteps, opStepToGroupIdMap);

                        workOrderOperationSteps.setWorkOrder(workOrder.getWorkOrder());
                        workOrderOperationSteps.setBusinessUnit(workOrder.getBusinessUnit());
                        workOrderOperationSteps.setRStatus("A");
                        workOrderOperationSteps.setGWorkOrderOperStepsPk(0);
                        workOrderOperationSteps.setStepOrderMtsn(0);
                        workOrderOperationSteps.setRouteRev(workOrder.getRouteRev());
                        workOrderOperationSteps.setStepOrderAttachmentGrp(0);
                        if ("Y".equals(workOrderOperationSteps.getAltOperation())) {
                            workOrderOperationSteps.setOperationStatus("A");
                        } else {
                            workOrderOperationSteps.setOperationStatus("W");
                        }
                        workOrderOperationSteps.setPlanApprovalStatus("APPROVED");
                        workOrderSerive.decideStepPlanNumberWhileAddingWoOpStep(workOrderOperationSteps);
                        objectsToSaveOrUpdate.add(workOrderOperationSteps);
                    }
                }
                manufacturingPlanDAO.saveOrUpdateObjects(objectsToSaveOrUpdate);
            }
        }
        return response;
    }
    
    public GetSpecificInstructiosForPlanResponseDTO getSpecificInstructiosForPlan(GetSpecificInstructiosForPlanRequestDTO request) {
        GetSpecificInstructiosForPlanResponseDTO response = new GetSpecificInstructiosForPlanResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(userInfo.getBusinessUnit());

        List<SnSpecInstructions> snSpecInstructionsList = manufacturingPlanDAO.getSpecificInstructiosForPlan(
                request.getPlanNumber(),
                request.getPlanRevision(),
                businessUnitList,
                true,
                snSetup.getSubstWorkOrder());

        if (snSpecInstructionsList == null) {
            snSpecInstructionsList = new ArrayList<>();
        }

        if (request.isExcludePlanZeroInstructions()) {
            response.setSpecificInstructionList(snSpecInstructionsList);
            return response;
        }

        Set<String> opCodeSet = new HashSet<>();
        List<SnSpecInstructions> snSpecInstructionsListOfNonPlan = new ArrayList<>();
        RoutingStepRelationResponseDTO resp = getRouteCodeByManufacturingPlan(request.getPlanNumber(), request.getPlanRevision(), request.getBusinessUnit());
        if (resp != null) {
            for (GRouteOperationSteps step : resp.getOperationSteps()) {
                SnSpecInstructions inst = snSpecInstructionsList.stream().filter(x ->
                        x.getOperationCode().equals(step.getOperationCode()) &&
                                x.getStepOrder() == step.getStepOrder() &&
                                x.getStepOrderSub() == step.getStepOrderSub()).
                        findFirst().orElse(null);

                // Getting planNumber = 0 instructions for common operations whose cloning is disabled if no plan specific instruction exists
                if (isNull(inst) && "T".equals(step.getCommonOperation()) && "F".equals(step.getCloneAssociatedSpecInst()) && !opCodeSet.contains(step.getOperationCode())) {
                    List<SnSpecInstructions> snSpecList = manufacturingPlanDAO.getSpecificInstructionsForMfgPlan(step.getOperationCode(),
                            null,
                            null,
                            0,
                            0,
                            null,
                            null,
                            null,
                            null,
                            businessUnitList,
                            snSetup.getSubstWorkOrder());

                    if (snSpecList != null) {
                        snSpecInstructionsListOfNonPlan.addAll(snSpecList);
                    }
                    opCodeSet.add(step.getOperationCode());
                }
            }
        }

        snSpecInstructionsList.addAll(snSpecInstructionsListOfNonPlan);
        response.setSpecificInstructionList(snSpecInstructionsList);
        return response;
    }

    public AddOperationCodeToPlanResponseDTO addOperationCodeToPlan(AddOperationCodeToPlanRequestDTO request) throws SQLException {
        AddOperationCodeToPlanResponseDTO response = new AddOperationCodeToPlanResponseDTO();
        Date dateModified = dateUtils.getCurrentDBDate();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GOperation operation = request.getOperation();
        // We can add an operation to plan only if it has no plan number
        // But in request, the plan number is set and expect the operation code to be updated with this plan number
        Long planNumber = operation.getPlanNumber();
        Long planRevision = operation.getPlanRevision();
        operation.setPlanRevision(0);
        operation.setPlanNumber(0);
        // plan approval status for updated operation code will be "NEW" since it will be part of plan
        List<Object> saveObjectList = new ArrayList<>();
        List<GUiCustomRecords> captureList = new ArrayList<>();
        
        // We will clone the operation code when add to plan as per discussion on 10 Sept 2019 (TQ-592)
        operation = operationDAO.cloneOperationCodeForPlan(operation, businessUnitList, planNumber, planRevision, userInfo.getLoginId(), true, saveObjectList, captureList);
        if(operation != null) {
            List<GOperation> operationList = new ArrayList<>();
            operation.setDateModified(dateModified);
            operationList.add(operation);
            List<List<GUiCustomRecords> > saveCaptureList = new ArrayList<>();
            saveCaptureList.add(captureList);
            GManufacturingChangeRecord changeEvent = operationCodeService.updateChangeEventForOperationCode(operation);
            changeEvent.setDateModified(dateModified);
            saveObjectList.add(changeEvent);
            operationDAO.saveObjectListOfOperationWithCapture(saveObjectList, operationList, saveCaptureList, null, null);
            
            convertMockDataToCloneDataSegmentForOperation(saveCaptureList, operationList);
            
        GManufacturingPlan gManufacturingPlan = manufacturingPlanDAO.getManufacturingPlan(operation.getPlanNumber(), operation.getPlanRevision(), businessUnitList, null);
        gManufacturingPlan.setAuditRevision(gManufacturingPlan.getAuditRevision() + 1);
        gManufacturingPlan.setWhoModified(userInfo.getLoginId());
        gManufacturingPlan.setDateModified(dateUtils.getCurrentDBDate());
        manufacturingPlanDAO.saveOrUpdateManufacturingPlan(gManufacturingPlan, null);
            response.setOperation(operationDAO.getOperation(operation.getOperationCode(), operation.getPlanNumber(), operation.getPlanRevision(), businessUnitList));
        }
        return response;
    }

    public List<String> getApprovalGroupsBySecurityGroup ( String loginId, String businessUnit ) {
        return getApprovalGroupsBySecurityGroup(loginId, businessUnit, false);
    }

    public List<String> getApprovalGroupsBySecurityGroup ( String loginId, String businessUnit, boolean ignoreLoginId ) {
        List<AcIdSecgrpRel> loginIdToSecurityGrpList = userDAO.getSecurityGrp( loginId, businessUnit );
        List<String> allowedSecurityGroupList = new ArrayList<>();
        Set<String> allowedApprovalGroupsSet = new HashSet<>();
        if ( loginIdToSecurityGrpList != null ) {
            loginIdToSecurityGrpList.forEach( ( loginIdToSecurityGrp ) -> {
                allowedSecurityGroupList.add( loginIdToSecurityGrp.getSecurityGroup() );
            } );
        }
        if ( !allowedSecurityGroupList.isEmpty() ) {
            List<GSecToApprGrp> securityGrpToApprovalGrpList = userDAO.getApprovalGrp( allowedSecurityGroupList, businessUnit );
            if ( securityGrpToApprovalGrpList != null ) {
                securityGrpToApprovalGrpList.forEach( ( securityGrpToApprovalGrp ) -> {
                    allowedApprovalGroupsSet.add( securityGrpToApprovalGrp.getApprovalGroup() );
                } );
            }
        }
        List<String> response = new ArrayList<>();
        allowedApprovalGroupsSet.forEach(row -> {
            response.add(row);
        });
        if(!ignoreLoginId) {
            response.add(loginId);
        }
        return response;
    }
    
    public GPlanApprListResponseDTO getGPlanApprovalList(GPlanApprListRequestDTO request){
        GPlanApprListResponseDTO response = new GPlanApprListResponseDTO();
        
        List<String> allowedApprovalGroupsList = null;
        if(request.isAuthorizedOnly()) {
            allowedApprovalGroupsList = this.getApprovalGroupsBySecurityGroup( userInfo.getLoginId(), userInfo.getBusinessUnit() );
        }
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GPlanAppr> approvalList = manufacturingPlanDAO.getGPlanApprovalList(request.getPlanItem(), request.getPlanNumber(), request.getPlanRevision(), 
                businessUnitList, false, request.getItemValue(), request.getSpecInstSn(), allowedApprovalGroupsList);
        
        if(request.getPlanItem() == null) { // comes from plan screen
            List<GPlanAppr> filterdApprovalList = new ArrayList<>();
            List<String> operationList = new ArrayList<>();
            GRouteCode priorPlanRouteCode = gRouteCodeDAO.getLatestRouteCodeByManufacturingPlan(
                    request.getPlanNumber(),
                    request.getPlanRevision(),
                    businessUnitList, "A");

            if (priorPlanRouteCode != null) {
                List<GRouteOperationSteps> priorRouteSteps = gRouteCodeDAO.getRouteOperationDetail(
                        priorPlanRouteCode.getRouteCode(),
                        priorPlanRouteCode.getRouteRev(),
                        priorPlanRouteCode.getRoutingSequenceId(),
                        businessUnitList,
                        priorPlanRouteCode.getRouteNumber(),
                        priorPlanRouteCode.getPlanNumber(),
                        priorPlanRouteCode.getPlanRevision(),
                        priorPlanRouteCode.getMrpRouteRev(),
                        priorPlanRouteCode.getAlternate());
                for(GRouteOperationSteps step: priorRouteSteps) {
                    operationList.add(step.getOperationCode());
                }
            }
            for(GPlanAppr appr: approvalList) {
                if("OPERATION CODE".equals(appr.getPlanItem())) {
                    if(operationList.contains(appr.getItemValue())) {
                        filterdApprovalList.add(appr);
                    }
                } else{
                    filterdApprovalList.add(appr);
                }
            }
            
            response.setGPlanApprList(filterdApprovalList);
        } else {
            response.setGPlanApprList(approvalList);
        }
        return response;
    }
    
    public GetSummeryChagesForPlanResponseDTO getSummaryChangesForPlan(GetSummeryChagesForPlanRequestDTO request) {
        GetSummeryChagesForPlanResponseDTO response = new GetSummeryChagesForPlanResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        response.setSummeryChanges(manufacturingPlanDAO.getSummaryChangeEventRecord(request.getPlanNumber(), request.getPlanRevision(), businessUnitList, null));
        GManufacturingPlan gManufacturingPlan = manufacturingPlanDAO.getManufacturingPlan(request.getPlanNumber(), request.getPlanRevision(), businessUnitList, null);
        if(gManufacturingPlan != null) {
            response.setDateModified(gManufacturingPlan.getDateModified());
            response.setAuditRevision(gManufacturingPlan.getAuditRevision());
            response.setRevisedBy(gManufacturingPlan.getWhoModified());
        }
        return response;
    }

    public void applyApprovalToWOs(UpdateReadyForApprovalStatusRequestDTO request, UpdateReadyForApprovalStatusResponseDTO response) throws Throwable {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        if ("PLAN HEADER".equals(request.getPlanItem()) && (!isNull(response.getgPlanApprResponse())) && "APPROVED".equals(response.getgPlanApprResponse().getPlanApprovalStatus())) {
            response.setWorkOrderList(applyPlanRoutingToWorkOrders(response.getgPlanApprResponse().getPlanNumber(), response.getgPlanApprResponse().getPlanRevision(), businessUnitList, true));
        }
    }

    private boolean canInsertMfgChangeRecord ( String eventType, GManufacturingChangeRecord changeRecord, Map<String, String> mfgChangeRecordAlreadyListed) {
        return (!isNull(changeRecord) && !(mfgChangeRecordAlreadyListed.containsKey(eventType) &&
                mfgChangeRecordAlreadyListed.get(eventType).equals(changeRecord.getBusinessUnit())));
    }

    public CreateUpdatePlanApprovalRequestDTO createUpdatePlanApprovals(CreateUpdatePlanApprovalRequestDTO req) throws SQLException, Throwable {
        CreateUpdatePlanApprovalRequestDTO response = new CreateUpdatePlanApprovalRequestDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<GPlanAppr> approvalList = req.getApprovalList();
        List<Object> saveObjectList = new ArrayList<>();
        List<GPlanAppr> items = new ArrayList<>();
        Map<String, String> mfgChangeRecordAlreadyListed = new HashMap<>();
        for (GPlanAppr approval : approvalList) {
            approval.setPlanNumber(req.getPlanNumber());
            approval.setPlanRevision(req.getPlanRevision());
            switch (req.getPlanApprovalStatus()) {
                case "ACC":
// Stating changes
                    if("ROUTING".equals(approval.getPlanItem())) {
                        GManufacturingChangeRecord changeRecord = updateChangeEventForAll(
                                approval.getPlanNumber(),
                                approval.getPlanRevision(),
                                businessUnitList,
                                "R", "APPROVED");
                        if (canInsertMfgChangeRecord("R", changeRecord, mfgChangeRecordAlreadyListed)) {
                            GManufacturingChangeRecord newRecord = new GManufacturingChangeRecord();
                            copyProperties(changeRecord, newRecord);
                            saveObjectList.add(newRecord);
                            mfgChangeRecordAlreadyListed.put("R", newRecord.getBusinessUnit());
                        }
                    } else if("OPERATION CODE".equals(approval.getPlanItem())) {
                        GManufacturingChangeRecord changeRecord = updateChangeEventForAll(approval.getPlanNumber(),
                                approval.getPlanRevision(),
                                businessUnitList,
                                "O", "APPROVED");
                        if (canInsertMfgChangeRecord("O", changeRecord, mfgChangeRecordAlreadyListed)) {
                            GManufacturingChangeRecord newRecord = new GManufacturingChangeRecord();
                            copyProperties(changeRecord, newRecord);
                            saveObjectList.add(newRecord);
                            mfgChangeRecordAlreadyListed.put("O", newRecord.getBusinessUnit());
                        }
                    } else if("INSTRUCTIONS".equals(approval.getPlanItem())) {
                        GManufacturingChangeRecord changeRecord = updateChangeEventForAll(approval.getPlanNumber(),
                                approval.getPlanRevision(),
                                businessUnitList,
                                "S", "APPROVED");
                        if (canInsertMfgChangeRecord("S", changeRecord, mfgChangeRecordAlreadyListed)) {
                            GManufacturingChangeRecord newRecord = new GManufacturingChangeRecord();
                            copyProperties(changeRecord, newRecord);
                            saveObjectList.add(newRecord);
                            mfgChangeRecordAlreadyListed.put("S", newRecord.getBusinessUnit());
                        }
                    }
// Ending changes
                    approval.setTransactedBy(userInfo.getLoginId());
                    approval.setTransactionCompleted(dateUtils.getCurrentDBDate());
                    approval.setPlanApprovalStatus(req.getPlanApprovalStatus());
                    saveObjectList.add(approval);
                    break;
                case "N/A":
                    approval.setTransactedBy(userInfo.getLoginId());
                    approval.setTransactionCompleted(dateUtils.getCurrentDBDate());
                    approval.setPlanApprovalStatus(req.getPlanApprovalStatus());
                    saveObjectList.add(approval);
                    break;
                case "REJ":
                    GPlanAppr newApproval = new GPlanAppr();
                    BeanUtils.copyProperties(approval, newApproval, "gPlanApprPk","transactionCompleted","transactedBy");
                    approval.setTransactedBy(userInfo.getLoginId());
                    approval.setTransactionCompleted(dateUtils.getCurrentDBDate());
                    approval.setPlanApprovalStatus(req.getPlanApprovalStatus());
                    saveObjectList.add(approval);
                    newApproval.setgPlanApprPk(0);
                    newApproval.setPlanApprovalStatus(null);
                    saveObjectList.add(newApproval);
                    break;
                default:
                    List<GPlanAppr> existedList = manufacturingPlanDAO.getGPlanApprovalList(
                            approval.getPlanItem(),
                            approval.getPlanNumber(),
                            approval.getPlanRevision(),
                            businessUnitList,
                            false,
                            approval.getItemValue(),
                            approval.getSpecInstSn());
                    boolean isDuplicate = false;
                    for (GPlanAppr existedApp : existedList) {
                        if (existedApp.getApprovedBy().equals(approval.getApprovedBy())) {
                            isDuplicate = true;
                            break;
                        }
                    }
                    if (!isDuplicate) {
                        approval.setgPlanApprPk(0);
                        approval.setAsmntOrder(0L);
                        approval.setPlanApprovalStatus(null);
                        saveObjectList.add(approval);
                    } else {
                        response.setMessage("DUPLICATE_LOGINID_APPROVAL_GRP");
                    }
                    break;
            }
            boolean exist = false;
            for (GPlanAppr item : items) {
                if (item.getPlanItem().equals(approval.getPlanItem())
                        && item.getItemValue().equals(approval.getItemValue())
                        && Objects.equals(item.getSpecInstSn(), approval.getSpecInstSn())) {
                    exist = true;
                }
            }
            if (!exist) {
                GPlanAppr item = new GPlanAppr();
                BeanUtils.copyProperties(approval, item);
                items.add(item);
            }
        }
        if (isNullorEmpty(response.getMessage())) {
            
            //getting specific instructions prier to approving
            GetSpecificInstructiosForPlanRequestDTO specificInstRequest = new GetSpecificInstructiosForPlanRequestDTO();
            specificInstRequest.setPlanNumber(req.getPlanNumber().longValue());
            specificInstRequest.setPlanRevision(req.getPlanRevision());
            specificInstRequest.setBusinessUnit(req.getBusinessUnit());
            specificInstRequest.setrStatus("A");
            specificInstRequest.setExcludePlanZeroInstructions(true);
            GetSpecificInstructiosForPlanResponseDTO specificInstResponse = getSpecificInstructiosForPlan(specificInstRequest);
            if(response.getWorkOrderList() == null) {
                List<String> woList = new ArrayList<>();
                response.setWorkOrderList(woList);
            }
            
            manufacturingPlanDAO.saveUpdatePlanApprovals(saveObjectList, items, businessUnitList, dateUtils.getCurrentDBDate(), userInfo.getLoginId(), req.getWorkOrder());
            for (GPlanAppr item : items) {
                List<GPlanAppr> newApprovalList = manufacturingPlanDAO.getGPlanApprovalList(item.getPlanItem(),
                        item.getPlanNumber(),
                        item.getPlanRevision(),
                        businessUnitList,
                        false,
                        item.getItemValue(),
                        item.getSpecInstSn());
                if ("PLAN HEADER".equals(item.getPlanItem()) && "APPROVED".equals(item.getPlanApprovalStatus())) {
                    mergeAllWoOrdersForMFG(applyPlanRoutingToWorkOrders(item.getPlanNumber(), item.getPlanRevision(), businessUnitList), response.getWorkOrderList());
                }
                CreateUpdatePlanApprovalRequestDTO sortReqDto = new CreateUpdatePlanApprovalRequestDTO();
                sortReqDto.setApprovalList(newApprovalList);
                sortPlanApprovals(sortReqDto); // fixing the display order
            }
            //updateing custom data element relation that were moved to approved
            if(specificInstResponse != null 
                    && specificInstResponse.getSpecificInstructionList() != null
                    && specificInstResponse.getSpecificInstructionList().size() > 0) {
                List<SnSpecInstructions> specInstructionsForPlan = specificInstResponse.getSpecificInstructionList();
                for(SnSpecInstructions specInstRecord : specInstructionsForPlan) {
                    //update datasegments
                    SnSpecInstructions newInst = snSpecInstDAO.getSpecificInstructionDetails(specInstRecord.getSpecInstSn(), specInstRecord.getBusinessUnit(), null);
                    if(newInst != null){
                        updateSnInstructionsDataSegments(newInst, specInstRecord);
                }
                }
            }
            response.setApprovalList(items); // So that client can know the plan item is approved or not along with the revision
            if(items.stream().anyMatch(x -> "APPROVED".equals(x.getPlanApprovalStatus()))) {
                response.setPlanApprovalStatus("APPROVED");
                setFirstApprovedSpecificInstruction(response, items);
            }

            // Check if Work Order Item has been approved, if so then update child work orders
            if (!isNullorEmpty(req.getWorkOrder()) && !"N/A".equals(req.getWorkOrder())) {
                GWorkOrders parentWorkOrder = workOrderDAO.getGWorkOrder(req.getWorkOrder(), req.getBusinessUnit());
                List<WorkOrderOperationStepModifiedResponseDTO> updatedParentOpSteps = workOrderDAO.getStepsAtChangeEventNumWithDetails(
                        null,
                        parentWorkOrder.getWorkOrder(),
                        parentWorkOrder.getBusinessUnit(),
                        parentWorkOrder.getChangeEventNum());
                response.setStepsChangedUnderLatestChangeEvent(updatedParentOpSteps);
                List<GWorkOrders> updatedChildWorkOrders = processChildWorkOrdersToApproved(parentWorkOrder);
                response.setUpdatedChildWorkOrders(updatedChildWorkOrders);
            }
        }
        return response;
    }

    private void setFirstApprovedSpecificInstruction(CreateUpdatePlanApprovalRequestDTO response, List<GPlanAppr> items) {
        for(GPlanAppr item: items) {
            if ("INSTRUCTIONS".equals(item.getPlanItem()) && "APPROVED".equals(item.getPlanApprovalStatus())) {
                response.setSnSpecInstructionsResponse(snSpecInstDAO.getSpecificInstructionDetails(item.getSpecInstSn(), item.getBusinessUnit(), null));
                break;
            }
        }
    }

    private void mergeAllWoOrdersForMFG(List<String> newList, List<String> oldList) {
        if(newList != null){
            oldList.addAll(newList);
        }
    }

    private List<String> applyPlanRoutingToWorkOrders(Long planNumber, Long planRevision, List<String> businessUnitList) throws SQLException {
        return applyPlanRoutingToWorkOrders(planNumber, planRevision, businessUnitList, false);
    }

    private List<String> applyPlanRoutingToWorkOrders(Long planNumber, Long planRevision, List<String> businessUnitList, boolean increment) throws SQLException {
        SFEFindWorkOrderRequestDTO findWorkOrderReqDto = new SFEFindWorkOrderRequestDTO();
        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(planNumber, planRevision, businessUnitList, null);
        findWorkOrderReqDto.setPartNumber(plan.getPartNumber());
        findWorkOrderReqDto.setPartRevision(plan.getPartRevision());
        findWorkOrderReqDto.setAlternate(plan.getAlternate());
        findWorkOrderReqDto.setCheckAlternate(true);
        findWorkOrderReqDto.setMrpRouteRev(plan.getMrpRouteRev());
        findWorkOrderReqDto.setCheckMrpRouteRev(true);
        findWorkOrderReqDto.setExcludeWorkOrderOpSteps(true);
        SFEWorkOrderListResponseDTO findResponse = shopFloorService.findWorkOrderList(findWorkOrderReqDto);
        List<SFEWorkOrderDTO> findWorkList = findResponse.getList();
        List<String> workOrderStringList = findWorkList.stream().map( e -> e.getWorkOrder()).collect(Collectors.toList());
        if(workOrderStringList.isEmpty()) {
            return workOrderStringList;
        }
        List<GWorkOrders> workOrders = workOrderDAO.getWorkOrders(workOrderStringList, "A", businessUnitList);

        GRouteCode priorPlanRouteCode = gRouteCodeDAO.getLatestRouteCodeByManufacturingPlan(
                plan.getPlanNumber(),
                plan.getPlanRevision(),
                businessUnitList, "A");

        if (workOrders != null && workOrders.size() > 0 && priorPlanRouteCode != null) {
            List<Object> objectsToSaveOrUpdate = new ArrayList();
            List<GRouteOperationSteps> priorRouteSteps = gRouteCodeDAO.getRouteOperationDetail(
                    priorPlanRouteCode.getRouteCode(),
                    priorPlanRouteCode.getRouteRev(),
                    priorPlanRouteCode.getRoutingSequenceId(),
                    businessUnitList,
                    priorPlanRouteCode.getRouteNumber(),
                    priorPlanRouteCode.getPlanNumber(),
                    priorPlanRouteCode.getPlanRevision(),
                    priorPlanRouteCode.getMrpRouteRev(),
                    priorPlanRouteCode.getAlternate());

            for (GWorkOrders workOrder : workOrders) {

                Map<String, Long> opStepToGroupIdMap = new HashMap<>();
                populateOpStepToGroupIdMapFromWo(workOrder, opStepToGroupIdMap);

                workOrder.setTemplateRouteCodeUsed(priorPlanRouteCode.getRouteCode());
                workOrder.setTemplateRouteRevUsed(priorPlanRouteCode.getRouteRev());
                workOrder.setTemplateRouteNumberUsed(priorPlanRouteCode.getRouteNumber());
                workOrder.setPlanNumber(planNumber == null ? 0 : planNumber.longValue());
                workOrder.setPlanRevision(planRevision == null ? 0 : planRevision.longValue());
                workOrder.setAlternate(plan.getAlternate());
                workOrder.setPlanApprovalStatus("APPROVED");
                workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision() + (increment ? 1 : 0));
                workOrder.setRouteRev(!isNull(workOrder.getRouteRev()) ? (workOrder.getRouteRev() + (increment ? 1L : 0L)) : 1L);

                workOrder.setHostLastImportDate(priorPlanRouteCode.getHostLastImportDate());
                workOrder.setHostMrpType(priorPlanRouteCode.getHostMrpType());
                workOrder.setHostOrganization(priorPlanRouteCode.getHostOrganization());

                workOrder.setMrpRouteRev(priorPlanRouteCode.getMrpRouteRev());
                workOrder.setRouteReleased(priorPlanRouteCode.getRouteReleased());
                workOrder.setRouteType(priorPlanRouteCode.getRouteType());
                workOrder.setWhoModifiedRouting(priorPlanRouteCode.getWhoModified());
                workOrder.setDateModifiedRouting(priorPlanRouteCode.getDateModified());

                objectsToSaveOrUpdate.add(workOrder);

                if(increment) {
                    GWorkOrdersAudit gWorkOrdersAudit = new GWorkOrdersAudit();
                    copyProperties(workOrder, gWorkOrdersAudit);
                    objectsToSaveOrUpdate.add(gWorkOrdersAudit);
                }

                for (GRouteOperationSteps operationStep : priorRouteSteps) {
                    GWorkOrderOperationSteps workOrderOperationSteps = new GWorkOrderOperationSteps();
                    BeanUtils.copyProperties(operationStep, workOrderOperationSteps);
                    workOrderOperationSteps.setWhoModifiedStep(userInfo.getLoginId());
                    workOrderOperationSteps.setDateModifiedStep(dateUtils.getCurrentDBDate());

                    // Not Nullable fields
                    ZNextId zNextIdStepSN = workOrderOperationStepsDAO.getNext("G_WORK_ORDER_OPERATION_STEPS", workOrderOperationSteps.getBusinessUnit(), "STEP_SN");
                    workOrderOperationSteps.setStepSn(zNextIdStepSN.getNextId());

                    setStepGroupId(workOrderOperationSteps, opStepToGroupIdMap);

                    workOrderOperationSteps.setWorkOrder(workOrder.getWorkOrder());
                    workOrderOperationSteps.setBusinessUnit(workOrder.getBusinessUnit());
                    workOrderOperationSteps.setRStatus("A");
                    workOrderOperationSteps.setGWorkOrderOperStepsPk(0);
                    workOrderOperationSteps.setStepOrderMtsn(0);
                    workOrderOperationSteps.setStepOrderAttachmentGrp(0);
                    if ("Y".equals(workOrderOperationSteps.getAltOperation())) {
                        workOrderOperationSteps.setOperationStatus("A");
                    } else {
                        workOrderOperationSteps.setOperationStatus("W");
                    }
                    workOrderOperationSteps.setRouteRev(workOrder.getRouteRev());
                    workOrderOperationSteps.setPlanApprovalStatus("APPROVED");
                    workOrderSerive.decideStepPlanNumberWhileAddingWoOpStep(workOrderOperationSteps);
                    objectsToSaveOrUpdate.add(workOrderOperationSteps);
                }
            }

            manufacturingPlanDAO.saveOrUpdateObjects(objectsToSaveOrUpdate);
        } else {
            workOrderStringList = new ArrayList<>();
        }
        return workOrderStringList;
    }
    
    public CreateUpdatePlanApprovalRequestDTO sortPlanApprovals(CreateUpdatePlanApprovalRequestDTO req) {
        List<GPlanAppr> approvalList = req.getApprovalList();
        for(int i=0;i<approvalList.size();i++) {
            approvalList.get(i).setAsmntOrder(1L + i);
        }
        manufacturingPlanDAO.saveOrUpdateObjects(approvalList);
        return req;
    }
    
    public SavePlanApprovalCommentsRequestDTO saveUpdateApprovalComments(SavePlanApprovalCommentsRequestDTO request) throws SQLException{
        SavePlanApprovalCommentsRequestDTO response = new SavePlanApprovalCommentsRequestDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        if( ("OPERATION CODE").equals(request.getPlanItem()) && request.getgOperation() != null){
            GOperation gOperation = request.getgOperation();
            
            gOperation.setApprovalMtsn(memoService.saveMemo("G", request.getBusinessUnit(), request.getApprovalDescription(), 0L));
            gOperation.setRevision(gOperation.getRevision() + 1);
            gOperation.setWhoModified(userInfo.getLoginId());
            gOperation.setDateModified(dateUtils.getCurrentDBDate());
            
            GManufacturingChangeRecord changeEvent = operationCodeService.updateChangeEventForOperationCode(gOperation);
            operationDAO.saveOrUpdateOperationCode(gOperation, false, changeEvent, null);
            response.setgOperation(operationDAO.getOperation(gOperation.getOperationCode(),
                                                             gOperation.getPlanNumber(),
                                                             gOperation.getPlanRevision(),
                                                             businessUnitList));
        
        } else if( ("INSTRUCTIONS").equals(request.getPlanItem()) && request.getSnSpecInstructions() != null){
            SnSpecInstructions oldInstruction = request.getSnSpecInstructions();
            SnSpecInstructions newInstruction = new SnSpecInstructions();
            BeanUtils.copyProperties(oldInstruction, newInstruction);
            oldInstruction.setRStatus("I");
            newInstruction.setSnSpecInstructionsPk(0L);
            newInstruction.setWhoModified(userInfo.getLoginId());
            newInstruction.setDateModified(dateUtils.getCurrentDBDate());
            newInstruction.setRStatus("A");
            newInstruction.setSpecInstRev(newInstruction.getSpecInstRev() + 1);
            newInstruction.setApprovalMtsn(memoService.saveMemo("SN", request.getBusinessUnit(), request.getApprovalDescription(), 0L));
            
            GManufacturingChangeRecord changeEvent = shopFloorService.updateChangeEventForSpecInstruction(newInstruction);
            snSpecInstDAO.saveOrUpdateSnSpecInstruction(oldInstruction, newInstruction, changeEvent);
            response.setSnSpecInstructions(snSpecInstDAO.getSpecificInstructionDetails(newInstruction.getSpecInstSn(), newInstruction.getBusinessUnit(), null));
            
        } else if( ("ROUTING").equals(request.getPlanItem()) && request.getgRouteCode() != null){
            GRouteCode routeCode = request.getgRouteCode();
            routeCode.setWhoModified(userInfo.getLoginId());
            routeCode.setDateModified(dateUtils.getCurrentDBDate());
            routeCode.setApprovalMtsn(memoService.saveMemo("G", request.getBusinessUnit(), request.getApprovalDescription(), 0L));
            manufacturingPlanDAO.saveOrUpdate(routeCode);
            response.setgRouteCode(gRouteCodeDAO.getRouteCodeByManufacturingPlan(routeCode.getPlanNumber(), routeCode.getPlanRevision(), businessUnitList));
        
        }  else if ("PLAN HEADER".equals(request.getPlanItem()) && request.getgManufacturingPlan() != null){
            GManufacturingPlan plan = request.getgManufacturingPlan();
            plan.setWhoModified(userInfo.getLoginId());
            plan.setDateModified(dateUtils.getCurrentDBDate());
            plan.setAuditRevision(plan.getAuditRevision() + 1);
            plan.setApprovalMtsn(memoService.saveMemo("G", request.getBusinessUnit(), request.getApprovalDescription(), 0L));
            
            GManufacturingPlanAudit hist = new GManufacturingPlanAudit();
            BeanUtils.copyProperties(plan, hist);
            List<Object> objectsToSave = new ArrayList<>();
            objectsToSave.add(plan);
            objectsToSave.add(hist);
            manufacturingPlanDAO.saveOrUpdateObjects(objectsToSave);
        }
        
        return response;
    }

    public UpdateReadyForApprovalStatusResponseDTO UpdateReadyForApprovalStatus(UpdateReadyForApprovalStatusRequestDTO request) throws Throwable {
        UpdateReadyForApprovalStatusResponseDTO response = new UpdateReadyForApprovalStatusResponseDTO();

        GPlanAppr gPlanAppr = new GPlanAppr();
        GPlanAppr responsePlanAppr = new GPlanAppr();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        Map<Long, SnSpecInstructions> instructionRelList = new HashMap<>();
        Transaction tx = null;
        try (Session session = sessionFactory.openSession()) {
            
            tx = session.beginTransaction(); 
            tx.setTimeout(3000); 

            
            //Transaction is here
             String rivision = null;
             if (request.planItem != null) {
                 GManufacturingChangeRecord changeRecord = null;
                 switch (request.planItem) {
                     case "ROUTING":
                         GRouteCode gRouteCodeResponse = manufacturingPlanDAO.UpdateGRouteCode(request.planNumber,
                                 request.planRevision,
                                 request.businessUnit,
                                 userInfo.getLoginId(),
                                 session);
                         rivision = String.valueOf(gRouteCodeResponse.getRouteRev());
                         gPlanAppr.setApprovedBy(gRouteCodeResponse.getWhoModified());
                         gPlanAppr.setTransactedBy(gRouteCodeResponse.getWhoModified());
                         gPlanAppr.setItemValue(gRouteCodeResponse.getRouteCode());
                         response.setgRouteCodeResponse(gRouteCodeResponse);
                         changeRecord = updateChangeEventForAll(
                                 session,
                                 request.planNumber,
                                 request.planRevision,
                                 businessUnitList,
                                 "R", "WAITING");
                         session.flush();
                         session.clear();
                         if (!isNull(changeRecord)) {
                             GManufacturingChangeRecord newRecord = new GManufacturingChangeRecord();
                             copyProperties(changeRecord, newRecord);
                             session.saveOrUpdate(newRecord);
                         }
                         break;
                     case "OPERATION CODE":
                         GOperation gOperationResponse = manufacturingPlanDAO.UpdateGOperation(request.planNumber,
                                 request.planRevision,
                                 request.itemValue,
                                 request.businessUnit,
                                 userInfo.getLoginId(),
                                 session);
                         rivision = String.valueOf(gOperationResponse.getRevision());
                         gPlanAppr.setApprovedBy(gOperationResponse.getWhoModified());
                         gPlanAppr.setPlanApprovalStatus(gOperationResponse.getPlanApprovalStatus());
                         gPlanAppr.setTransactedBy(gOperationResponse.getWhoModified());
                         gPlanAppr.setItemValue(gOperationResponse.getOperationCode());
                         response.setgOperationResponse(gOperationResponse);
                         changeRecord = updateChangeEventForAll(
                                 session,
                                 request.planNumber,
                                 request.planRevision,
                                 businessUnitList,
                                 "O", "WAITING");
                         session.flush();
                         session.clear();
                         if (!isNull(changeRecord)) {
                             GManufacturingChangeRecord newRecord = new GManufacturingChangeRecord();
                             copyProperties(changeRecord, newRecord);
                             session.saveOrUpdate(newRecord);
                         }
                         manufacturingPlanDAO.updateRouteOperationStep(gOperationResponse, session);
                         break;
                     case "INSTRUCTIONS":
                         SnSpecInstructions oldSpecInstruction = snSpecInstDAO.getSpecificInstructionDetails(request.getSpecInstSn(), request.getBusinessUnit(), null);
                         SnSpecInstructions snSpecInstructionsResponse = manufacturingPlanDAO.UpdateGInstruction(request.specInstSn,
                                 request.businessUnit,
                                 userInfo.getLoginId(),
                                 session);
                         rivision = String.valueOf(snSpecInstructionsResponse.getSpecInstRev());
                         gPlanAppr.setApprovedBy(snSpecInstructionsResponse.getWhoModified());
                         gPlanAppr.setPlanApprovalStatus(snSpecInstructionsResponse.getPlanApprovalStatus());
                         gPlanAppr.setTransactedBy(snSpecInstructionsResponse.getWhoModified());
                         gPlanAppr.setSpecInstSn(snSpecInstructionsResponse.getSpecInstSn());
                         gPlanAppr.setItemValue(snSpecInstructionsResponse.getOperationCode());
                         response.setSnSpecInstructionsResponse(snSpecInstructionsResponse);
                         changeRecord = updateChangeEventForAll(
                                 session,
                                 request.planNumber,
                                 request.planRevision,
                                 businessUnitList,
                                 "S", "WAITING");
                         updateSnInstructionsDataSegments(snSpecInstructionsResponse, oldSpecInstruction);
                         session.flush();
                         session.clear();
                         if (!isNull(changeRecord)) {
                             GManufacturingChangeRecord newRecord = new GManufacturingChangeRecord();
                             copyProperties(changeRecord, newRecord);
                             session.saveOrUpdate(newRecord);
                         }
                         break;
                     case "WORK ORDER":
                         GWorkOrders gWorkOrderResponse
                                 = manufacturingPlanDAO.updateGWorkOrders(
                                 request.itemValue,
                                 request.planNumber,
                                 request.planRevision,
                                 request.businessUnit,
                                 request.getgPlanningApprovalType(),
                                 userInfo.getLoginId(),
                                 session);

                         manufacturingPlanDAO.updateChildWorkOrdersApprovalStatus(
                                 session,
                                 request.getPlanItem(),
                                 "WAITING",
                                 request.getgPlanningApprovalType(),
                                 request.getBusinessUnit(),
                                 userInfo.getLoginId());

                         rivision = String.valueOf(gWorkOrderResponse.getChangeEventNum());
                         gPlanAppr.setApprovedBy(gWorkOrderResponse.getWhoModifiedRouting());
                         gPlanAppr.setTransactedBy(gWorkOrderResponse.getWhoModifiedRouting());
                         gPlanAppr.setItemValue(String.valueOf(gWorkOrderResponse.getWorkOrder()));
                         response.setgWorkOrderResponse(gWorkOrderResponse);
                         
                         List<GWorkOrderOperationSteps> gWorkOrderOperationStepses = workOrderDAO.getWorkOrderOpStepList(gWorkOrderResponse.getWorkOrder(), 
                                businessUnitList, 
                                gWorkOrderResponse.getRouteRev());
                         if(gWorkOrderOperationStepses != null && gWorkOrderOperationStepses.size() > 0){
                            gWorkOrderOperationStepses = gWorkOrderOperationStepses.stream()
                                    .filter(element -> "NEW".equals(element.getPlanApprovalStatus()))
                                    .collect(Collectors.toList());

                            if(gWorkOrderOperationStepses != null && gWorkOrderOperationStepses.size() > 0){
                                gWorkOrderOperationStepses.forEach(element -> {
                                        element.setPlanApprovalStatus("WAITING");
                                        element.setRouteRev(gWorkOrderResponse.getRouteRev());
                                        element.setDateModifiedStep(gWorkOrderResponse.getDateModifiedRouting());
                                        element.setWhoModifiedStep(gWorkOrderResponse.getWhoModifiedRouting());
                                    }
                                ); 
                                workOrderDAO.saveOrUpdateObjects(gWorkOrderOperationStepses);
                            }
                            
                            
                            List<SnSpecInstructions> instructionList = shopFloorDAO.getWorkinstructionListForWorkOrder(gWorkOrderResponse.getWorkOrder(), gWorkOrderResponse.getPlanNumber(), gWorkOrderResponse.getPlanRevision(), businessUnitList);
                            if(instructionList != null && instructionList.size() > 0){
                                instructionList = instructionList.stream()
                                        .filter(element -> (element.getPlanApprovalStatus() == null || !element.getPlanApprovalStatus().equals("APPROVED")))
                                        .collect(Collectors.toList());

                                if(instructionList != null && instructionList.size() > 0){
                                    instructionList.forEach(element -> {
                                                        element.setPlanApprovalStatus(gWorkOrderResponse.getPlanApprovalStatus());
                                                        element.setDateModified(gWorkOrderResponse.getDateModifiedRouting());
                                                        element.setWhoModified(gWorkOrderResponse.getWhoModifiedRouting());
                                                    }
                                                ); 
                                    shopFloorDAO.saveOrUpdateSpecificInstructionList(instructionList);
                                }
                            }
                         }
                         break;
                     default:
                         break;
                 }   } else {
             }

             //38805	TIPWeb - MFG Plan - Ready to approve adds current user -- Do not save Plan appr != Header with transacted by user 
//            Long asmntOrder = 0L;
//            gPlanAppr.setTransactionCompleted(dateUtils.getCurrentDBDate());
//            gPlanAppr.setPlanItem(request.planItem);
//            gPlanAppr.setPlanNumber(request.planNumber);
//            gPlanAppr.setPlanRevision(request.planRevision);
//            gPlanAppr.setBusinessUnit(request.businessUnit);
//            gPlanAppr.setItemValue(request.itemValue);
//            gPlanAppr.setAsmntOrder(asmntOrder);
//            gPlanAppr.setPlanApprovalStatus("ACC");
//            gPlanAppr.setRevision(rivision);
//
//            session.saveOrUpdate(gPlanAppr);
            
           
            
            List<GPlanApprTypeApprGrp> objectList = manufacturingPlanDAO.getGPlanApprTypeApprGrp(request.gPlanningApprovalType, request.businessUnit, session);
            
            if(objectList.isEmpty()){
                
                GPlanAppr gPlanApprov = new GPlanAppr();
                gPlanApprov.setItemValue(request.itemValue);
                gPlanApprov.setPlanItem(request.planItem);
                gPlanApprov.setPlanNumber(request.planNumber);
                gPlanApprov.setPlanRevision(request.planRevision);
                gPlanApprov.setBusinessUnit(request.businessUnit);
                gPlanApprov.setSpecInstSn(request.specInstSn);
                if ("WORK ORDER".equals(request.getPlanItem())) {
                    manufacturingPlanDAO.processToApproved(gPlanApprov, session, dateUtils.getCurrentDBDate(), userInfo.getLoginId(), businessUnitList, response.getgWorkOrderResponse().getWorkOrder());
                    GWorkOrders workOrder = workOrderDAO.getGWorkOrder(session, response.getgWorkOrderResponse().getWorkOrder(), request.businessUnit);
                    List<WorkOrderOperationStepModifiedResponseDTO> updatedParentOpSteps = workOrderDAO.getStepsAtChangeEventNumWithDetails(
                            session,
                            workOrder.getWorkOrder(),
                            workOrder.getBusinessUnit(),
                            workOrder.getChangeEventNum());
                    response.setStepsChangedUnderLatestChangeEvent(updatedParentOpSteps);
                    response.setgWorkOrderResponse(workOrder);
                    List<GWorkOrders> updatedChildWorkOrders = actualProcessChildWorkOrdersToApproved(session, workOrder, instructionRelList);
                    response.setUpdatedChildWorkOrders(updatedChildWorkOrders);
                }
                else {
                    manufacturingPlanDAO.processToApproved(gPlanApprov, session, dateUtils.getCurrentDBDate(), userInfo.getLoginId(), businessUnitList, null);
                }
// Starting changes
                if("ROUTING".equals(request.getPlanItem())) {
                    GManufacturingChangeRecord changeRecord = updateChangeEventForAll(
                            session,
                            request.getPlanNumber(),
                            request.getPlanRevision(),
                            businessUnitList,
                            "R", "APPROVED");
                    session.flush();
                    session.clear();
                    if (!isNull(changeRecord)) {
                        GManufacturingChangeRecord newRecord = new GManufacturingChangeRecord();
                        copyProperties(changeRecord, newRecord);
                        session.saveOrUpdate(newRecord);
                    }
                } else if("OPERATION CODE".equals(request.getPlanItem())) {
                    GManufacturingChangeRecord changeRecord = updateChangeEventForAll(
                            session,
                            request.getPlanNumber(),
                            request.getPlanRevision(),
                            businessUnitList,
                            "O", "APPROVED");
                    session.flush();
                    session.clear();
                    if (!isNull(changeRecord)) {
                        GManufacturingChangeRecord newRecord = new GManufacturingChangeRecord();
                        copyProperties(changeRecord, newRecord);
                        session.saveOrUpdate(newRecord);
                    }
                } else if("INSTRUCTIONS".equals(request.getPlanItem())) {
                    GManufacturingChangeRecord changeRecord = updateChangeEventForAll(
                            session,
                            request.getPlanNumber(),
                            request.getPlanRevision(),
                            businessUnitList,
                            "S", "APPROVED");
                    session.flush();
                    session.clear();
                    if (!isNull(changeRecord)) {
                        GManufacturingChangeRecord newRecord = new GManufacturingChangeRecord();
                        copyProperties(changeRecord, newRecord);
                        session.saveOrUpdate(newRecord);
                    }
                }
// Ending changes

                responsePlanAppr.setPlanApprovalStatus("APPROVED");
                responsePlanAppr.setItemValue(request.itemValue);
                responsePlanAppr.setPlanNumber(request.planNumber);
                responsePlanAppr.setPlanRevision(request.planRevision);
                responsePlanAppr.setBusinessUnit(request.businessUnit);
                responsePlanAppr.setSpecInstSn(request.specInstSn);
            } else {
                responsePlanAppr.setPlanApprovalStatus("WAITING");
                responsePlanAppr.setItemValue(request.itemValue);
                responsePlanAppr.setPlanNumber(request.planNumber);
                responsePlanAppr.setPlanRevision(request.planRevision);
                responsePlanAppr.setBusinessUnit(request.businessUnit);
                responsePlanAppr.setSpecInstSn(request.specInstSn);
            }

             response.setgPlanApprResponse(responsePlanAppr);
            for(GPlanApprTypeApprGrp object: objectList){
                GPlanAppr obj = new GPlanAppr();
                //obj.setTransactionCompleted(dateUtils.getCurrentDBDate());
                obj.setPlanItem(request.planItem);
                obj.setPlanNumber(request.planNumber);
                obj.setPlanRevision(request.planRevision);
                obj.setBusinessUnit(request.businessUnit);
                obj.setItemValue(request.itemValue);
                obj.setAsmntOrder(object.getAsmntOrder());
                obj.setApprovedBy(object.getApprovalGroup());
                obj.setSpecInstSn(request.getSpecInstSn());
                obj.setRevision(rivision);
                session.saveOrUpdate(obj);
               
            }
      
            
//transaction is here            
            
            tx.commit(); 
        } catch (Exception e) {
            e.printStackTrace();
            if (tx != null) {
                tx.rollback();
            }
            
        }

        if(response.getgWorkOrderResponse() != null) {
            for (Map.Entry<Long, SnSpecInstructions> entry : instructionRelList.entrySet()) {
                SnSpecInstructions newInst = snSpecInstDAO.getSpecificInstructionDetails(entry.getKey(), response.getgWorkOrderResponse().getBusinessUnit(), null);
                if (newInst != null) {
                    updateSnInstructionsDataSegments(newInst, entry.getValue());
                }
            }
        }
        
         List<GPlanAppr> newApprovalList = manufacturingPlanDAO.getGPlanApprovalList(request.getPlanItem(), 
                        request.getPlanNumber(), 
                        request.getPlanRevision(),
                        businessUnitList,
                        false,
                        request.getItemValue(),
                        request.getSpecInstSn());
                CreateUpdatePlanApprovalRequestDTO sortReqDto = new CreateUpdatePlanApprovalRequestDTO();
                sortReqDto.setApprovalList(newApprovalList);
                sortPlanApprovals(sortReqDto); 

        return response;
    }

    public WorkInstChangeEventResponseDTO cancelChangeEvent(CancelChangeEventRequestDTO request) throws Exception {
        WorkInstChangeEventResponseDTO response = new WorkInstChangeEventResponseDTO();
        List<GWorkOrders> approvedWorkOrders = new ArrayList<>();

        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        Transaction tx = null;
        try (Session session = sessionFactory.openSession()) {

            tx = session.beginTransaction();
            tx.setTimeout(3000);

            try {

                if (!isNull(request.getPlanItem())) {
                    switch (request.getPlanItem()) {
                        case "WORK ORDER": {
                            GWorkOrders gWorkOrders =
                                    workOrderDAO.getGWorkOrder(session, request.getItemValue(), businessUnitList);
                            long changeEventNum = gWorkOrders.getChangeEventNum();
                            gWorkOrders.setChangeEventNum(changeEventNum - 1);
                            long routeRev = gWorkOrders.getRouteRev();
                            Long newRouteRev = workOrderDAO.getMaxGWoOpStepsRouteRev(session, request.getItemValue(), gWorkOrders.getBusinessUnit());
                            if(isNull(newRouteRev) || newRouteRev < routeRev) {
                                newRouteRev = routeRev;
                            }
                            newRouteRev++;
                            gWorkOrders.setRouteRev(newRouteRev);
                            gWorkOrders.setWorkOrderRevision(gWorkOrders.getWorkOrderRevision() + 1);
                            gWorkOrders.setPlanApprovalStatus("APPROVED");
                            gWorkOrders.setHoldStepOrder(null);
                            gWorkOrders.setHoldStepOrderSub(null);
                            session.update(gWorkOrders);
                            approvedWorkOrders.add(gWorkOrders);

                            GWorkOrdersAudit gWorkOrdersAudit = new GWorkOrdersAudit();
                            copyProperties(gWorkOrders, gWorkOrdersAudit);
                            session.save(gWorkOrdersAudit);

                            // Update change event child work orders
                            Date now  = dateUtils.getCurrentDBDate();
                            List<GWorkOrders> childWOList = workOrderDAO.getChildWorkOrders(session,
                                    gWorkOrders.getWorkOrder(),
                                    gWorkOrders.getBusinessUnit());

                            for (GWorkOrders childWO : childWOList) {
                                childWO.setChangeEventParentWorkOrder(null);
                                childWO.setChangeEventNum(childWO.getChangeEventNum() - 1);
                                childWO.setPlanApprovalStatus("APPROVED");
                                childWO.setHoldStepOrder(null);
                                childWO.setHoldStepOrderSub(null);
                                childWO.setRouteRev(childWO.getRouteRev() + 1);
                                childWO.setWorkOrderRevision(childWO.getWorkOrderRevision() + 1);
                                childWO.setWhoModifiedRouting(userInfo.getLoginId());
                                childWO.setDateModifiedRouting(now);
                                GWorkOrdersAudit workOrderAudit = new GWorkOrdersAudit();
                                copyProperties(childWO, workOrderAudit);
                                session.saveOrUpdate(childWO);
                                session.saveOrUpdate(workOrderAudit);
                                approvedWorkOrders.add(childWO);
                            }


                            List<SnSpecInstructions> instructionList = shopFloorDAO.getWorkinstructionListForWorkOrderSpecific(request.getItemValue(), null, null, businessUnitList, changeEventNum);
                            for(SnSpecInstructions instruction : instructionList) {
                                manufacturingPlanDAO.revertGInstruction(
                                        instruction.getSpecInstSn(),
                                        changeEventNum,
                                        request.getBusinessUnit(),
                                        session);
                            }

                            List<GWorkOrderOperationSteps> oldOperationRecords =
                                    workOrderDAO.getOldGWorkOrderOperationSteps(session, request.getItemValue(), request.getBusinessUnit(), changeEventNum - 1);

                            List<GWorkOrderOperationSteps> filteredOperationSteps = new ArrayList<>();

                            for(GWorkOrderOperationSteps record : oldOperationRecords) {
                                GWorkOrderOperationSteps found = null;
                                for(GWorkOrderOperationSteps record1 : filteredOperationSteps) {
                                    if (record1.getStepOrder() == record.getStepOrder() && record1.getStepOrderSub() == record.getStepOrderSub()) {
                                        found = record1;
                                        break;
                                    }
                                }
                                if(isNull(found)) {
                                    filteredOperationSteps.add(record);
                                } else {
                                    if(found.getRouteRev() < record.getRouteRev()) {
                                        filteredOperationSteps.remove(found);
                                        filteredOperationSteps.add(record);
                                    }
                                }
                            }

                            List<GWorkOrderOperationSteps> operationRecordsToRevert =
                                    workOrderDAO.getGWorkOrderOperationStepsAtChange(session, request.getItemValue(), request.getBusinessUnit(), changeEventNum);

                            for (GWorkOrderOperationSteps record : operationRecordsToRevert) {
//                                record.setRStatus("I");
//                                session.update(record);
                                session.delete(record);
                            }

                            for (GWorkOrderOperationSteps record : filteredOperationSteps) {
                                workOrderDAO.revertGWorkOrderOperationSteps(session, record, newRouteRev, userInfo.getLoginId());
                            }

                            WorkOrderQueryResult result = new WorkOrderQueryResult();
                            copyProperties(gWorkOrders, result);

                            response.setWorkOrder(result);
                        }
                        break;
                        default:
                            break;
                    }
                }
                tx.commit();
            } catch(Exception e) {
                if (!isNull(tx)) {
                    tx.rollback();
                }
                throw e;
            }
        }
        response.setApprovedWorkOrders(approvedWorkOrders);

        return response;
    }

    public BaseDTO cancelPlanApproval(CancelPlanApprovalRequestDTO request) throws Throwable {
        BaseDTO response = new UpdateReadyForApprovalStatusResponseDTO();

        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        Transaction tx = null;
        try (Session session = sessionFactory.openSession()) {

            tx = session.beginTransaction();
            tx.setTimeout(3000);

            try {

                if(!isNull(request.getPlanItem())) {
                    switch (request.getPlanItem()) {
                        case "PLAN HEADER": {

                            GManufacturingChangeRecord changeRecord = null;

                            GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(request.getPlanNumber(), request.getPlanRevision(), businessUnitList, null, session);
                            plan.setPlanApprovalStatus("NEW");
                            plan.setDateModified(null);
                            plan.setWhoModified("");
                            plan.setAuditRevision(plan.getAuditRevision() + 1);
                            session.saveOrUpdate(plan);
                            GManufacturingPlanAudit planAudit = new GManufacturingPlanAudit();
                            copyProperties(plan, planAudit);
                            session.save(planAudit);

                            manufacturingPlanDAO.cancelGRouteCode(request.getPlanNumber(),
                                    request.getPlanRevision(),
                                    request.getBusinessUnit(),
                                    userInfo.getLoginId(),
                                    session);

                            changeRecord = updateChangeEventForAll(request.getPlanNumber(),
                                    request.getPlanRevision(),
                                    businessUnitList,
                                    "R", "NEW");
                            if (!isNull(changeRecord)) {
                                session.update(changeRecord);
                            }

                            manufacturingPlanDAO.cancelGOperation(request.getPlanNumber(),
                                    request.getPlanRevision(),
                                    request.getBusinessUnit(),
                                    userInfo.getLoginId(),
                                    session);

                            changeRecord = updateChangeEventForAll(request.getPlanNumber(),
                                    request.getPlanRevision(),
                                    businessUnitList,
                                    "O", "NEW");
                            if (!isNull(changeRecord)) {
                                session.update(changeRecord);
                            }

                            manufacturingPlanDAO.cancelGInstruction(request.getPlanNumber(),
                                    request.getPlanRevision(),
                                    request.getBusinessUnit(),
                                    userInfo.getLoginId(),
                                    session);

                            changeRecord = updateChangeEventForAll(request.getPlanNumber(),
                                    request.getPlanRevision(),
                                    businessUnitList,
                                    "S", "NEW");
                            if (!isNull(changeRecord)) {
                                session.update(changeRecord);
                            }

                            manufacturingPlanDAO.deletePlanApprs(request.getPlanNumber(), request.getPlanRevision(), request.getBusinessUnit(), session);
                        }
                        break;
                        case "WORK ORDER": {
                            manufacturingPlanDAO.cancelGWorkOrders(
                                    request.getItemValue(),
                                    request.getPlanNumber(),
                                    request.getPlanRevision(),
                                    request.getBusinessUnit(),
                                    request.getgPlanningApprovalType(),
                                    userInfo.getLoginId(),
                                    businessUnitList,
                                    session);

                            manufacturingPlanDAO.updateChildWorkOrdersApprovalStatus(
                                    session,
                                    request.getPlanItem(),
                                    "NEW",
                                    request.getgPlanningApprovalType(),
                                    request.getBusinessUnit(),
                                    userInfo.getLoginId());

                            manufacturingPlanDAO.deleteGWorkOrdersPlanApprs(request.getItemValue(), request.getBusinessUnit(), session);
                        }
                        break;
                        default:
                            break;
                    }
                }
                tx.commit();
            } catch (Exception e) {
                if (tx != null) {
                    tx.rollback();
                }
                throw e;
            }
        }

        return response;
    }

    public SavePlanApprovalCommentsRequestDTO getMfgPlanByNumberAndRevision(MfgPlanApplyRoutingStepsRequestDTO request){
        SavePlanApprovalCommentsRequestDTO response = new SavePlanApprovalCommentsRequestDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(request.getPlanNumber(), request.getPlanRevision(), businessUnitList, null);
        response.setgManufacturingPlan(plan);
        return response;
    }
    
    public SavePlanApprovalCommentsRequestDTO getSpecificInstructionBySn(MfgPlanApplyRoutingStepsRequestDTO request){
        SavePlanApprovalCommentsRequestDTO response = new SavePlanApprovalCommentsRequestDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(request.getPlanNumber(), request.getPlanRevision(), businessUnitList, null);
        SnSpecInstructions instruction = snSpecInstDAO.getSpecificInstructionDetails(
                    request.getSpecInstSn(),
                    request.getBusinessUnit(),
                    null
            );
        instruction.setPlanningApprovalType(plan.getPlanningApprovalType());
        response.setSnSpecInstructions(instruction);
        return response;
    }
    
    public SavePlanApprovalCommentsRequestDTO getOperationCodeByPlanAndOperation(MfgPlanApplyRoutingStepsRequestDTO request){
        SavePlanApprovalCommentsRequestDTO response = new SavePlanApprovalCommentsRequestDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(request.getPlanNumber(), request.getPlanRevision(), businessUnitList, null);
        GOperation operation = operationDAO.getGOperationByPlanNumber(
                    null,
                    request.getOperationCode(),
                    request.getPlanNumber(),
                    request.getPlanRevision(),
                    request.getBusinessUnit()
            );
        GOperationExt oldExt = operationDAO.getOperationCodeExtensionForPlanNumber(operation,null);
        if(oldExt != null) {
            BeanUtils.copyProperties(oldExt, operation, "GOperationPk");
        }
        if(plan != null) {
            operation.setPlanningApprovalType(plan.getPlanningApprovalType());
        }
        response.setgOperation(operation);
        return response;
    }
    
    public ManufacturingPlanQueryListResponseDTO getManufacturingPlanForDashBoard(BaseRequestDTO request) {
        ManufacturingPlanQueryListResponseDTO response = new ManufacturingPlanQueryListResponseDTO();
        List<String> allowedApprovalGroupsList = getApprovalGroupsBySecurityGroup(userInfo.getLoginId(), userInfo.getBusinessUnit());
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(userInfo.getBusinessUnit());
        response.setManufacturingPlanList(manufacturingPlanDAO.getManufacturingPlanForDashBoard(allowedApprovalGroupsList, userInfo.getBusinessUnit(), businessUnitList));
        return response;
    }

    public List<GRouteOperationSteps> getRouteOperationsStepsForPlan(Long planNumber, Long planRevision, List<String> businessUnitList) {
        List<GRouteOperationSteps> gRouteOpSteps = new ArrayList<>();
        GRouteCode routeCode = gRouteCodeDAO.getRouteCodeByManufacturingPlan(planNumber, planRevision, businessUnitList);
        if(!isNull(routeCode)){
            gRouteOpSteps = gRouteCodeDAO.getRouteOperationDetail(
                    routeCode.getRouteCode(),
                    routeCode.getRouteRev(),
                    routeCode.getRoutingSequenceId(),
                    businessUnitList,
                    routeCode.getRouteNumber(),
                    routeCode.getPlanNumber(),
                    routeCode.getPlanRevision(),
                    routeCode.getMrpRouteRev(),
                    routeCode.getAlternate());
        }
        return gRouteOpSteps;
    }
    
    public List<String> operationCodesAreInRoutingOperationStepRelation(UpdateReadyForApprovalStatusRequestDTO request, List<String> businessUnitList, List<GRouteOperationSteps> gRouteOpSteps) {
        List<GOperation> gOperationList = operationDAO.getOperationListByPlanNumber(request.getPlanNumber(), request.getPlanRevision(), businessUnitList);
        if(gRouteOpSteps == null) {
            gRouteOpSteps = getRouteOperationsStepsForPlan(request.getPlanNumber(), request.getPlanRevision(), businessUnitList);
        }
        List<String> opCodesNotConsumed = new ArrayList<String>();
        for (GOperation opCode : gOperationList) {
            Boolean flag = false;
            for (GRouteOperationSteps routeStep : gRouteOpSteps) {
                if (opCode.getOperationCode().equals(routeStep.getOperationCode())
                        && opCode.getBusinessUnit().equals(routeStep.getBusinessUnit()) && opCode.getRStatus().equals("A")) {
                    flag = true;
                }
            }
            if (opCode.getRStatus().equals("A") && !flag) {
                opCodesNotConsumed.add(opCode.getOperationCode());
            }
        }
        return opCodesNotConsumed;
    }

    /**
     * @param routeStepA
     * @param routeStepB
     * @return 1 if order of routeStepA is greater than routeStepB
     * -1 if order of routeStepA is less than routeStepB
     * 0 if order of routeStepA and routeStepB are equal
     */
    private int compareRouteStepsOrder(GRouteOperationSteps routeStepA, GRouteOperationSteps routeStepB) {
        int response;
        if (routeStepA.getStepOrder() == routeStepB.getStepOrder()) {
            if (routeStepA.getStepOrderSub() == routeStepB.getStepOrderSub()) {
                if (routeStepA.getGRouteOperationStepsPk() == routeStepB.getGRouteOperationStepsPk()) {
                    response = 0;
                } else {
                    response = routeStepA.getGRouteOperationStepsPk() > routeStepB.getGRouteOperationStepsPk() ? 1 : -1;
                }
            } else {
                response = routeStepA.getStepOrderSub() > routeStepB.getStepOrderSub() ? 1 : -1;
            }
        } else {
            response = routeStepA.getStepOrder() > routeStepB.getStepOrder() ? 1 : -1;
        }
        return response;
    }

    private boolean isTheLastRouteOperationStepAlternateOrParent(List<GRouteOperationSteps> routeSteps) {
        GRouteOperationSteps lastOperationStep = null;
        for (GRouteOperationSteps routeStep : routeSteps) {
            if (lastOperationStep == null || compareRouteStepsOrder(routeStep, lastOperationStep) > 0) {
                lastOperationStep = routeStep;
            }
        }
        return lastOperationStep != null && ("P".equals(lastOperationStep.getLaunchExternalType()) || "Y".equals(lastOperationStep.getAltOperation()));
    }

    public UpdateReadyForApprovalStatusResponseDTO updateReadyForApprovalStatusForPlanHeader(UpdateReadyForApprovalStatusRequestDTO request) throws Throwable {
        UpdateReadyForApprovalStatusResponseDTO response = new UpdateReadyForApprovalStatusResponseDTO();
        String revision = null;
        GPlanAppr gPlanAppr = new GPlanAppr();
        GPlanAppr responsePlanAppr = new GPlanAppr();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<GRouteOperationSteps> routeStepsRelatedToPlan = getRouteOperationsStepsForPlan(request.getPlanNumber(), request.getPlanRevision(), businessUnitList);
        List<String> opCodesNotConsumed = this.operationCodesAreInRoutingOperationStepRelation(request, businessUnitList, routeStepsRelatedToPlan);
        if (!opCodesNotConsumed.isEmpty()) {
            response.setOpCodesNotInRouting(opCodesNotConsumed);
            response.setMessage("OP_CODE_NOT_ADDED_TO_ROUTING");
            return response;
        }
        if(isTheLastRouteOperationStepAlternateOrParent(routeStepsRelatedToPlan)) {
            response.setMessage("THE_LAST_STEP_IN_THE_ROUTING_CANNOT_BE_A_PARENT_OR_ALTERNATE_OPERATION");
            return response;
        }
        Transaction tx = null;
        Session session = null;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(3000);
            
            String responseMessage = null;

            GManufacturingPlan gManufactoringPlanResponse
                    = manufacturingPlanDAO.getManufacturingPlan(
                    request.planNumber,
                    request.planRevision,
                    businessUnitList,
                    null,
                    session);
            
            gManufactoringPlanResponse.setWhoModified(userInfo.getLoginId());
            revision = String.valueOf(gManufactoringPlanResponse.getAuditRevision() + 1);
            gPlanAppr.setApprovedBy(gManufactoringPlanResponse.getWhoModified());
            gPlanAppr.setTransactedBy(gManufactoringPlanResponse.getWhoModified());
            gPlanAppr.setItemValue(String.valueOf(gManufactoringPlanResponse.getPartNumber()));

            response.setgManufacturingPlanResponse(gManufactoringPlanResponse);

            //Setting Routing records ready for approval
            GetRouteCodeByPlanRequestDTO routingRequest = new GetRouteCodeByPlanRequestDTO();
            routingRequest.setPlanNumber(request.planNumber);
            routingRequest.setPlanRevision(request.planRevision);
            routingRequest.setBusinessUnit(request.businessUnit);
            RoutingStepRelationResponseDTO routingResponse = getRouteCodeByManufacturingPlan(routingRequest);
            if(routingResponse != null 
                    && routingResponse.getgRouteCode() != null 
                    && "NEW".equals(routingResponse.getgRouteCode().getPlanApprovalStatus())) {
                UpdateReadyForApprovalStatusRequestDTO routingReadyRequest = new UpdateReadyForApprovalStatusRequestDTO();
                routingReadyRequest.setPlanItem("ROUTING");
                routingReadyRequest.setPlanNumber(request.getPlanNumber());
                routingReadyRequest.setItemValue(routingResponse.getgRouteCode().getRouteCode());
                routingReadyRequest.setPlanRevision(request.getPlanRevision());
                routingReadyRequest.setBusinessUnit(request.getBusinessUnit());
                routingReadyRequest.setSpecInstSn(0);
                routingReadyRequest.setgPlanningApprovalType(request.getgPlanningApprovalType());
                UpdateReadyForApprovalStatusResponseDTO resp = UpdateReadyForApprovalStatus(routingReadyRequest);
                if(resp != null && resp.getgPlanApprResponse() != null && !"APPROVED".equals(resp.getgPlanApprResponse().getPlanApprovalStatus())) {
                     responseMessage = "ONE_OR_MORE_APPROVAL_RECORDS_ASSOCIATED_WITH_THIS_PLAN_REVISION_HAVE_NOT_BEEN_SATISFIED_PLEASE_REVIEW_THE_PLAN_APPROVAL_LIST";
                }
            }

            //Setting operation records ready for approval
            OperationCodeQueryRequestDTO operationRequest = new OperationCodeQueryRequestDTO();
            operationRequest.setPlanNumber(request.getPlanNumber());
            operationRequest.setPlanRevision(request.getPlanRevision());
            operationRequest.setBusinessUnit(request.getBusinessUnit());
            operationRequest.setrStatus("A");
            OperationCodeQueryResponseDTO operationResponse = operationCodeService.getOperationCodeQueryResult(operationRequest);
            if(operationResponse != null 
                    && operationResponse.getOperationCodeList()!= null 
                    && operationResponse.getOperationCodeList().size() > 0) {
                List<GOperation> operationCodesForPlan = operationResponse.getOperationCodeList();
                for(GOperation operationRecord : operationCodesForPlan) {
                    if("NEW".equals(operationRecord.getPlanApprovalStatus())) {
                       UpdateReadyForApprovalStatusRequestDTO operationReadyRequest = new UpdateReadyForApprovalStatusRequestDTO();
                       operationReadyRequest.setPlanItem("OPERATION CODE");
                       operationReadyRequest.setPlanNumber(request.getPlanNumber());
                       operationReadyRequest.setItemValue(operationRecord.getOperationCode());
                       operationReadyRequest.setPlanRevision(request.getPlanRevision());
                       operationReadyRequest.setBusinessUnit(request.getBusinessUnit());
                       operationReadyRequest.setSpecInstSn(0);
                       operationReadyRequest.setgPlanningApprovalType(request.getgPlanningApprovalType());
                       UpdateReadyForApprovalStatusResponseDTO resp = UpdateReadyForApprovalStatus(operationReadyRequest);
                       if(resp != null && resp.getgPlanApprResponse() != null && !"APPROVED".equals(resp.getgPlanApprResponse().getPlanApprovalStatus())) {
                            responseMessage = "ONE_OR_MORE_APPROVAL_RECORDS_ASSOCIATED_WITH_THIS_PLAN_REVISION_HAVE_NOT_BEEN_SATISFIED_PLEASE_REVIEW_THE_PLAN_APPROVAL_LIST";
                       }
                    }
                }
            }

            //Setting specific instruction records ready for approval
            GetSpecificInstructiosForPlanRequestDTO specificInstRequest = new GetSpecificInstructiosForPlanRequestDTO();
            specificInstRequest.setPlanNumber(request.getPlanNumber().longValue());
            specificInstRequest.setPlanRevision(request.getPlanRevision());
            specificInstRequest.setBusinessUnit(request.getBusinessUnit());
            specificInstRequest.setrStatus("A");
            specificInstRequest.setExcludePlanZeroInstructions(true);
            GetSpecificInstructiosForPlanResponseDTO specificInstResponse = getSpecificInstructiosForPlan(specificInstRequest);
            if(specificInstResponse != null 
                    && specificInstResponse.getSpecificInstructionList() != null
                    && specificInstResponse.getSpecificInstructionList().size() > 0) {
                List<SnSpecInstructions> specInstructionsForPlan = specificInstResponse.getSpecificInstructionList();
                for(SnSpecInstructions specInstRecord : specInstructionsForPlan) {
                    if("NEW".equalsIgnoreCase(specInstRecord.getPlanApprovalStatus())) {
                       UpdateReadyForApprovalStatusRequestDTO specificInstReadyRequest = new UpdateReadyForApprovalStatusRequestDTO();
                       specificInstReadyRequest.setPlanItem("INSTRUCTIONS");
                       specificInstReadyRequest.setPlanNumber(request.getPlanNumber());
                       specificInstReadyRequest.setItemValue(specInstRecord.getOperationCode());
                       specificInstReadyRequest.setPlanRevision(request.getPlanRevision());
                       specificInstReadyRequest.setPlanRevision(request.getPlanRevision());
                       specificInstReadyRequest.setBusinessUnit(request.getBusinessUnit());
                       specificInstReadyRequest.setSpecInstSn(specInstRecord.getSpecInstSn());
                       specificInstReadyRequest.setgPlanningApprovalType(request.getgPlanningApprovalType());
                       UpdateReadyForApprovalStatusResponseDTO resp = UpdateReadyForApprovalStatus(specificInstReadyRequest);
                       //update datasegments for waiting status
                       updateSnInstructionsDataSegments(resp.getSnSpecInstructionsResponse(), specInstRecord);
                       // check if status moved to approved
                       SnSpecInstructions SpecInstApproved = snSpecInstDAO.getSpecificInstructionDetails(specInstRecord.getSpecInstSn(), specInstRecord.getBusinessUnit(), null);
                       if("APPROVED".equals(SpecInstApproved.getPlanApprovalStatus())) {
                           updateSnInstructionsDataSegments(SpecInstApproved, resp.getSnSpecInstructionsResponse());
                       }
                       if(resp != null && resp.getgPlanApprResponse() != null && !"APPROVED".equals(resp.getgPlanApprResponse().getPlanApprovalStatus())) {
                            responseMessage = "ONE_OR_MORE_APPROVAL_RECORDS_ASSOCIATED_WITH_THIS_PLAN_REVISION_HAVE_NOT_BEEN_SATISFIED_PLEASE_REVIEW_THE_PLAN_APPROVAL_LIST";
                       }
                    }
                }
            }

            if (!isNullorEmpty(responseMessage)) {
                response.setMessage(responseMessage);
            }
            
            Long asmntOrder = 0L;
            gPlanAppr.setTransactionCompleted(dateUtils.getCurrentDBDate());
            gPlanAppr.setPlanItem(request.planItem);
            gPlanAppr.setPlanNumber(request.planNumber);
            gPlanAppr.setPlanRevision(request.planRevision);
            gPlanAppr.setBusinessUnit(request.businessUnit);
            gPlanAppr.setItemValue(request.itemValue);
            gPlanAppr.setAsmntOrder(asmntOrder);
            gPlanAppr.setPlanApprovalStatus("ACC");
            gPlanAppr.setRevision(revision);

            session.saveOrUpdate(gPlanAppr);
            
           
            
            List<GPlanApprTypeApprGrp> objectList = manufacturingPlanDAO.getGPlanApprTypeApprGrp(request.gPlanningApprovalType, request.businessUnit, session);
            
            if(objectList.isEmpty() && isNullorEmpty(responseMessage)){
                
                GPlanAppr gPlanApprov = new GPlanAppr();
                gPlanApprov.setItemValue(request.itemValue);
                gPlanApprov.setPlanItem(request.planItem);
                gPlanApprov.setPlanNumber(request.planNumber);
                gPlanApprov.setPlanRevision(request.planRevision);
                gPlanApprov.setBusinessUnit(request.businessUnit);
                gPlanApprov.setSpecInstSn(request.specInstSn);
                
                manufacturingPlanDAO.processToApproved(gPlanApprov, session, dateUtils.getCurrentDBDate(), userInfo.getLoginId(), businessUnitList, null);
                responsePlanAppr.setPlanApprovalStatus("APPROVED");
                responsePlanAppr.setItemValue(request.itemValue);
                responsePlanAppr.setPlanNumber(request.planNumber);
                responsePlanAppr.setPlanRevision(request.planRevision);
                responsePlanAppr.setBusinessUnit(request.businessUnit);
                responsePlanAppr.setSpecInstSn(request.specInstSn);
            } else {
                gManufactoringPlanResponse.setPlanApprovalStatus("WAITING");
                gManufactoringPlanResponse.setDateModified(dateUtils.getCurrentDBDate());
                gManufactoringPlanResponse.setWhoModified(userInfo.getLoginId());            
                gManufactoringPlanResponse.setAuditRevision(gManufactoringPlanResponse.getAuditRevision() + 1);
                GManufacturingPlanAudit hist = new GManufacturingPlanAudit();
                BeanUtils.copyProperties(gManufactoringPlanResponse, hist);
                session.saveOrUpdate(gManufactoringPlanResponse);
                session.saveOrUpdate(hist);
                responsePlanAppr.setPlanApprovalStatus("WAITING");
                responsePlanAppr.setItemValue(request.itemValue);
                responsePlanAppr.setPlanNumber(request.planNumber);
                responsePlanAppr.setPlanRevision(request.planRevision);
                responsePlanAppr.setBusinessUnit(request.businessUnit);
                responsePlanAppr.setSpecInstSn(request.specInstSn);
            }
            
             response.setgPlanApprResponse(responsePlanAppr);
            for(GPlanApprTypeApprGrp object: objectList){
                GPlanAppr obj = new GPlanAppr();
                //obj.setTransactionCompleted(dateUtils.getCurrentDBDate());
                obj.setPlanItem(request.planItem);
                obj.setPlanNumber(request.planNumber);
                obj.setPlanRevision(request.planRevision);
                obj.setBusinessUnit(request.businessUnit);
                obj.setItemValue(request.itemValue);
                obj.setAsmntOrder(object.getAsmntOrder());
                obj.setApprovedBy(object.getApprovalGroup());
                obj.setSpecInstSn(request.getSpecInstSn());
                obj.setRevision(revision);
                session.saveOrUpdate(obj);
               
            }
            tx.commit();
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            System.err.println(e);
        } finally {
            session.close();
        }
        List<GPlanAppr> newApprovalList = manufacturingPlanDAO.getGPlanApprovalList(request.getPlanItem(), 
                        request.getPlanNumber(), 
                        request.getPlanRevision(),
                        businessUnitList,
                        false,
                        request.getItemValue(),
                        request.getSpecInstSn());
        CreateUpdatePlanApprovalRequestDTO sortReqDto = new CreateUpdatePlanApprovalRequestDTO();
        sortReqDto.setApprovalList(newApprovalList);
        sortPlanApprovals(sortReqDto); 
        return response;
    }
    
    public void updateSnInstructionsDataSegments(SnSpecInstructions inst, SnSpecInstructions origInst) throws Throwable{
        EnableCustomDataCaptureRequestDTO dataCapture = new EnableCustomDataCaptureRequestDTO(inst.getSnSpecInstructionsPk(), inst.getSpecInstRev(), "SNS", "specificInstructions", true, inst.getWhoModified(), inst.getBusinessUnit());
        List<ElementSpecificDataDTO> elementSpecData = new ArrayList<>();
        CustomElementGetResponseDTO allElements = customDataCaptureService.getElementsByCustomRecord(new CustomElementGetRequestDTO(origInst.getSnSpecInstructionsPk(), origInst.getSpecInstRev(), origInst.getBusinessUnit(), "SNS", "specificInstructions"));
        for(CustomElementDTO element : allElements.getElements()){
            ElementSpecificDataDTO spec = new ElementSpecificDataDTO();
            spec.setElementId(element.getElementId());
            spec.setIsRequired(element.getIsRequired());
            if("recordAsset".equals(element.getElementType())) {
                List<GUiAssetSpecData> assetSpecData = customElementDao.getGUiAssetSpecDataByCustomRecPkAndElementId(allElements.getCustomRecordDetail().getGUiCustomRecordsPk(), element.getElementId(),
                        "specificInstructions");
                spec.setRecordAssetGroupsGrid(assetSpecData);
            }
            elementSpecData.add(spec);
        }
        dataCapture.setElementSpecData(elementSpecData);
        customDataCaptureService.updateRecordsToElementsRelation(dataCapture);
    }
    
    public ManufacturingPlanAuditTrailResponseDTO getManufacturingPlanAuditList(ManufacturingPlanAuditTrailRequestDTO request) {
        ManufacturingPlanAuditTrailResponseDTO response = new ManufacturingPlanAuditTrailResponseDTO();
        if (request.getPlanNumber() > 0) {
            response.setManufacturingPlanAudits(manufacturingPlanDAO.getManufacturingPlanAuditList(
                    request.getPlanNumber(),
                    request.getPlanRevision(),
                    request.getBusinessUnit()
            ));
        }
        return response;
    }

    private void updateWorkOrderWithRouting(GManufacturingPlan manufacturingPlan, List<String> workOrdersList, String businessUnit) throws SQLException {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
        GManufacturingPlan priorPlan = manufacturingPlanDAO.getManufacturingPlan(manufacturingPlan.getPlanNumber(),
                manufacturingPlan.getPlanRevision() - 1, businessUnitList,"APPROVED");
        if(priorPlan != null) {
            List<GWorkOrders> workOrders = workOrderDAO.getWorkOrders(workOrdersList, "A", businessUnitList);

            GRouteCode priorPlanRouteCode = gRouteCodeDAO.getLatestRouteCodeByManufacturingPlan(priorPlan.getPlanNumber(),
                    priorPlan.getPlanRevision(), businessUnitList, "A");

            if(workOrders != null && workOrders.size() > 0 && priorPlanRouteCode != null) {
                List<Object> objectsToSaveOrUpdate = new ArrayList();
                List<GRouteOperationSteps> priorRouteSteps = gRouteCodeDAO.getRouteOperationDetail(
                        priorPlanRouteCode.getRouteCode(),
                        priorPlanRouteCode.getRouteRev(),
                        priorPlanRouteCode.getRoutingSequenceId(),
                        businessUnitList,
                        priorPlanRouteCode.getRouteNumber(),
                        priorPlanRouteCode.getPlanNumber(),
                        priorPlanRouteCode.getPlanRevision(),
                        priorPlanRouteCode.getMrpRouteRev(),
                        priorPlanRouteCode.getAlternate());

                for(GWorkOrders workOrder : workOrders) {

                    Map<String, Long> opStepToGroupIdMap = new HashMap<>();
                    populateOpStepToGroupIdMapFromWo(workOrder, opStepToGroupIdMap);

                    workOrder.setTemplateRouteCodeUsed(priorPlanRouteCode.getRouteCode());
                    workOrder.setTemplateRouteRevUsed(priorPlanRouteCode.getRouteRev());
                    workOrder.setTemplateRouteNumberUsed(priorPlanRouteCode.getRouteNumber());

                    workOrder.setHostLastImportDate(priorPlanRouteCode.getHostLastImportDate());
                    workOrder.setHostMrpType(priorPlanRouteCode.getHostMrpType());
                    workOrder.setHostOrganization(priorPlanRouteCode.getHostOrganization());

                    workOrder.setMrpRouteRev(priorPlanRouteCode.getMrpRouteRev());
                    workOrder.setRouteReleased(priorPlanRouteCode.getRouteReleased());
                    workOrder.setRouteType(priorPlanRouteCode.getRouteType());
                    workOrder.setWhoModifiedRouting(priorPlanRouteCode.getWhoModified());
                    workOrder.setDateModifiedRouting(priorPlanRouteCode.getDateModified());
                    workOrder.setPlanNumber(priorPlan.getPlanNumber());
                    workOrder.setPlanRevision(priorPlan.getPlanRevision());

                    objectsToSaveOrUpdate.add(workOrder);

                    for(GRouteOperationSteps operationStep : priorRouteSteps) {
                        GWorkOrderOperationSteps workOrderOperationSteps = new GWorkOrderOperationSteps();
                        BeanUtils.copyProperties(operationStep, workOrderOperationSteps);
                        workOrderOperationSteps.setWhoModifiedStep(userInfo.getLoginId());
                        workOrderOperationSteps.setDateModifiedStep(dateUtils.getCurrentDBDate());

                        ZNextId zNextIdStepSN = workOrderOperationStepsDAO.getNext("G_WORK_ORDER_OPERATION_STEPS", workOrderOperationSteps.getBusinessUnit(), "STEP_SN");
                        workOrderOperationSteps.setStepSn(zNextIdStepSN.getNextId());

                        setStepGroupId(workOrderOperationSteps, opStepToGroupIdMap);

                        workOrderOperationSteps.setWorkOrder(workOrder.getWorkOrder());
                        workOrderOperationSteps.setBusinessUnit(workOrder.getBusinessUnit());
                        workOrderOperationSteps.setRStatus("A");
                        workOrderOperationSteps.setGWorkOrderOperStepsPk(0);
                        workOrderOperationSteps.setStepOrderMtsn(0);
                        workOrderOperationSteps.setRouteRev(workOrder.getRouteRev());
                        workOrderOperationSteps.setStepOrderAttachmentGrp(0);
                        if("Y".equals(workOrderOperationSteps.getAltOperation())) {
                            workOrderOperationSteps.setOperationStatus("A");
                        } else {
                            workOrderOperationSteps.setOperationStatus("W");
                        }
                        workOrderOperationSteps.setPlanApprovalStatus("APPROVED");
                        workOrderSerive.decideStepPlanNumberWhileAddingWoOpStep(workOrderOperationSteps);
                        objectsToSaveOrUpdate.add(workOrderOperationSteps);
                    }
                }

                manufacturingPlanDAO.saveOrUpdateObjects(objectsToSaveOrUpdate);
            }
        }
    }

    public ReportResponseDTO generateManufacturingPlanReport(GetManufacturingPlanReportRequestDTO request) throws  Throwable {
        ReportResponseDTO response = new ReportResponseDTO();
        String webAppContextPath = context.getRealPath("");
        String compiledReportFilePath = webAppContextPath + File.separator
                + "WEB-INF" + File.separator + "reports" + File.separator
                + "manufacturingPlanReport" + File.separator + "ManufacturingPlanReport.jasper";
        List<ReportRequestToWriteDTO> reportToWriteList = new ArrayList<>();
        List <AttachmentRequestDTO> attachmentList = new ArrayList<>();
        ReportResponseDTO responsePdf = this.fillManufacturingPlanReport(compiledReportFilePath, request, attachmentList);
        if (attachmentList.size() > 0) {
            ReportRequestToWriteDTO reportToWrite = new ReportRequestToWriteDTO();
            reportToWrite.setReportResponse(responsePdf);
            reportToWrite.setAttachmentList(attachmentList);
            reportToWriteList.add(reportToWrite);
            response = reportService.generateZipReport(reportToWriteList, "ManufacturingPlanReport", request.getBusinessUnit());
        } else {
            response = responsePdf;
        }
        return response;
    }
    
    public ReportResponseDTO fillManufacturingPlanReport(String compiledReportFilePath, GetManufacturingPlanReportRequestDTO request, List <AttachmentRequestDTO> attachmentList) throws JRException, Throwable {
        List<String> businessUnits = new ArrayList<>(1);
        businessUnits.add(request.getBusinessUnit());
        ReportResponseDTO response = new ReportResponseDTO();
        Map parameters = new HashMap();
        
        StringBuilder planComments = new StringBuilder();
        StringBuilder changeComments = new StringBuilder();
        
        ManufacturingPlanReportApprovalDTO planApproval = new ManufacturingPlanReportApprovalDTO();
        PageHeaderInfoMfgPlanReportDTO mfgPlanPageHeaderInfo = new PageHeaderInfoMfgPlanReportDTO();

        parameters.put("planData", fillManufacturingPlanPlanHeaderData(request, planComments, changeComments, planApproval,
                businessUnits, attachmentList, mfgPlanPageHeaderInfo));
        parameters.put("summaryChangeData", fillManufacturingPlanSummaryChangeData(request, businessUnits));
        if(request.getPrintPlanApprovals() && !planApproval.getApprovalList().isEmpty()) {
            parameters.put("approvalData", reportService.convertSingleObjectToJRBeanCollection(planApproval));
        } else {
            parameters.put("approvalData", null);
        }
        parameters.put("routingData", fillManufacturingPlanRouteData(request, attachmentList, false));
        parameters.put("routingListData", fillManufacturingPlanRouteData(request, attachmentList, true));
        parameters.put("operationCodeData", fillManufacturingPlanOperationData(request, businessUnits));
        parameters.put("specificInstructionData", fillManufacturingPlanSpecificInstructionData(request, businessUnits));
        parameters.put("planComments", planComments.toString());
        parameters.put("changeComments", changeComments.toString());

        parameters.put("isWasReport", request.getIsWasReport());
        parameters.put("printOpCodeDetail",request.getPrintOpCodeDetail());
        parameters.put("printPlanApprovals",request.getPrintPlanApprovals());
        parameters.put("printRoutingDetail", request.getPrintRoutingDetail());
        parameters.put("printSumRoutingList", request.getPrintSumRoutingList());
        parameters.put("printSpecificInsDetail", request.getPrintSpecificInsDetail());

        parameters.put("printPlanHeader", request.getPrintPlanHeader());
        parameters.put("pageHeaderInfo", getMfgPageHeaderInfoString(mfgPlanPageHeaderInfo));
        parameters.put("printSumPlanApprovals", request.getPrintSumPlanApprovals());
        // summary plan approvals: for each unique approval group, get the latest transacted plan approval row
        parameters.put("summaryPlanApprovalData", fillSummaryPlanApprovalForMfgPlanReport(planApproval, request.getPrintSumPlanApprovals()));
       
        long start = System.currentTimeMillis();
        JasperPrint jasperPrint = JasperFillManager.fillReport(compiledReportFilePath, parameters, new JREmptyDataSource());
        System.out.println("GT Process Report filling time : " + (System.currentTimeMillis() - start));

        reportService.exportToPdf(jasperPrint, response, "Manufacturing_Plan_" + request.getPlanNumber() + "_" + request.getPlanRevision() + ".pdf");

        return response;
    }
    
    private String getMemoHtmlForModule(Long mtsn, String businessUnit) {
        return getMemoHtmlForModule(mtsn, businessUnit, "G");
    }
    
    private String getMemoHtmlForModule(Long mtsn, String businessUnit, String moduleType) {
        if(mtsn == null || mtsn == 0) {
            return null;
        }
        String htmlText = memoService.getMemoText(new MemoRequestDTO(moduleType, "A", mtsn), businessUnit, false).getMemoHtml();
        if(htmlText != null) {
            htmlText = StringHelper.filterMemoTextForPdf(htmlText);
        }
        return htmlText;
    }
    
    private List<GRouteOperationStepsDetailsDTO> getRouteOperationStepsDetailsForRoute(GRouteCode routeCode) {
        return gRouteCodeDAO.getRouteOperationStepList(routeCode.getRouteCode(),
                            routeCode.getRouteRev(),
                            routeCode.getRouteNumber(),
                            routeCode.getRoutingSequenceId(),
                            routeCode.getBusinessUnit(),
                            businessUnitService.getBusinessUnitList(routeCode.getBusinessUnit()),
                            routeCode.getPlanNumber(),
                            routeCode.getPlanRevision(),
                            routeCode.getMrpRouteRev(),
                            routeCode.getAlternate());
    }

    private boolean isRouteOpStepInTheList(GRouteOperationStepsDetailsDTO currentOpStepData, List<OperationStepForFilter>selectedOperationSteps) {
        for(OperationStepForFilter selectedOperationStep : selectedOperationSteps) {
            if(selectedOperationStep.getStepOrder()==currentOpStepData.getStepOrder() && selectedOperationStep.getStepOrderSub().equals(currentOpStepData.getStepOrderSub())){
                return false;
            }
        }
        return true;
    }

    private void removeUnselectedActiveOperationSteps(List<GRouteOperationStepsDetailsDTO> routeOpStepData, List<OperationStepForFilter>selectedOperationSteps) {
        for(int i = 0; i < routeOpStepData.size(); i++){
            if(isRouteOpStepInTheList(routeOpStepData.get(i), selectedOperationSteps) && !routeOpStepData.get(i).isDeleted()) {
                routeOpStepData.remove(i);
                i--;
            }
        }
    }

    private boolean sameOperationStepData(GRouteOperationStepsDetailsDTO previousOpStepData, GRouteOperationStepsDetailsDTO currentOpStepData) {
        return previousOpStepData.getStepOrder().equals(currentOpStepData.getStepOrder())
                 && previousOpStepData.getStepOrderSub().equals(currentOpStepData.getStepOrderSub());
    }

    private int getIndexOfOpStepInTheCurrentListData(List<GRouteOperationStepsDetailsDTO> routeOpStepData, GRouteOperationStepsDetailsDTO olderOperationStep) {
        int index = -1;
        for(int i = 0; i < routeOpStepData.size(); i++) {
            if(sameOperationStepData(olderOperationStep, routeOpStepData.get(i))){
                return i;
            }
        }
        return index;
    }

    private List<String> getIgnorePropertiesForRoutingList() {
        List<String> ignoreProperties = new ArrayList<>();
        ignoreProperties.add("routeRev");
        ignoreProperties.add("opcodeRevision");
        ignoreProperties.add("isWas");
        ignoreProperties.add("deleted");
        ignoreProperties.add("commonOperation");
        ignoreProperties.add("operationDesc");
        return ignoreProperties;
    }

    private List<GRouteOperationStepsDetailsDTO> mergeOpStepWithPreviousPlanRevOpSteps(GetManufacturingPlanReportRequestDTO request, String currentRevRouteCode,
                                                List<GRouteOperationStepsDetailsDTO> currentPlanRevRouteOpSteps) throws Exception{
        if(currentPlanRevRouteOpSteps == null) {
            currentPlanRevRouteOpSteps = new ArrayList<>();
        }
        RoutingStepRelationResponseDTO previousPlanRevRouteDetails = getRouteCodeByManufacturingPlan(
                request.getPlanNumber(), request.getPlanRevision() - 1, request.getBusinessUnit());
        ManufacturingPlanReportRouteDataDTO previousPlanRevRouteData = new ManufacturingPlanReportRouteDataDTO();
        GRouteCode routeCode = previousPlanRevRouteDetails.getgRouteCode();
        List<GRouteOperationStepsDetailsDTO> routeOperationStepsForReport = new ArrayList<>();

        if(currentRevRouteCode.equals(routeCode.getRouteCode())) {
            copyProperties(routeCode, previousPlanRevRouteData);
            previousPlanRevRouteData.convertRouteTypeKeyToValue();
            List<GRouteOperationStepsDetailsDTO> previousPlanRevRouteOpSteps = getRouteOperationStepsDetailsForRoute(routeCode);

            List<String> ignoreProperties = getIgnorePropertiesForRoutingList();
            for(GRouteOperationStepsDetailsDTO previousPlanRevRouteOpStep : previousPlanRevRouteOpSteps) {
                int index = getIndexOfOpStepInTheCurrentListData(currentPlanRevRouteOpSteps, previousPlanRevRouteOpStep);
                if(index == -1) {
                    previousPlanRevRouteOpStep.setIsWas("WAS");
                    routeOperationStepsForReport.add(previousPlanRevRouteOpStep);
                    previousPlanRevRouteOpStep.setDeleted(true);
                } else {
                    if(!utilDAO.compareTwoSameDomainObject(previousPlanRevRouteOpStep, currentPlanRevRouteOpSteps.get(index), ignoreProperties)) {
                        currentPlanRevRouteOpSteps.get(index).setIsWas("IS");
                        routeOperationStepsForReport.add(currentPlanRevRouteOpSteps.get(index));
                        previousPlanRevRouteOpStep.setIsWas("WAS");
                        routeOperationStepsForReport.add(previousPlanRevRouteOpStep);
                    } else { // Same Steps Need not to be added in the is/Was Report.
                        currentPlanRevRouteOpSteps.get(index).setIsWas("N/A");
                    }
                }

            }

            for(GRouteOperationStepsDetailsDTO currentRevisionOpStepData: currentPlanRevRouteOpSteps) {
                if(isNullorEmpty(currentRevisionOpStepData.getIsWas())) {
                    currentRevisionOpStepData.setIsWas("IS");
                    routeOperationStepsForReport.add(currentRevisionOpStepData);
                }
            }

        }
        return  routeOperationStepsForReport;
    }
    
    private JRBeanCollectionDataSource fillManufacturingPlanRouteData(GetManufacturingPlanReportRequestDTO request
            , List <AttachmentRequestDTO> attachmentList, boolean isRoutingListData) throws Exception{
        if((isRoutingListData && !request.getPrintSumRoutingList()) || (!isRoutingListData && !request.getPrintRoutingDetail())) {
            return null;
        }
        RoutingStepRelationResponseDTO routeCodeDetails = getRouteCodeByManufacturingPlan(
                request.getPlanNumber(), request.getPlanRevision(), request.getBusinessUnit());
        ManufacturingPlanReportRouteDataDTO routeData = new ManufacturingPlanReportRouteDataDTO();
        JRBeanCollectionDataSource routeDataSource = null;
        GRouteCode routeCode = routeCodeDetails.getgRouteCode();
        if(routeCode != null) {
            copyProperties(routeCode, routeData);
            routeData.convertRouteTypeKeyToValue();
            List<GRouteOperationStepsDetailsDTO> routeOpStepData = getRouteOperationStepsDetailsForRoute(routeCode);
            if(request.getIsWasReport()) {
                routeOpStepData = mergeOpStepWithPreviousPlanRevOpSteps(request, routeCode.getRouteCode(), routeOpStepData);
            }
            Collections.sort(routeOpStepData);
            if(!isNull(request.getSelectedRouteOpSteps()) && !request.getSelectedRouteOpSteps().isEmpty()){
                removeUnselectedActiveOperationSteps(routeOpStepData, request.getSelectedRouteOpSteps());
            }

            if(isRoutingListData || request.getIsWasReport()){
                if((isRoutingListData || request.getIsWasReport()) && routeOpStepData.isEmpty()){
                    return null;
                }
                convertOperationStepDataForMFGReport(routeOpStepData);
            }
            routeData.setRoutingStep(new JRBeanCollectionDataSource(routeOpStepData));
            fillManufacturingPlanGenericApprovalData(routeData, request, routeCode, attachmentList);
            routeDataSource = reportService.convertSingleObjectToJRBeanCollection(routeData);
        }
        return routeDataSource;
    }
    
    private void fillManufacturingPlanGenericApprovalData(ManufacturingPlanReportApprovalDTO approvalData, GetManufacturingPlanReportRequestDTO request,
            Object parentObject, List <AttachmentRequestDTO> attachmentList
    ) {
        GPlanApprListRequestDTO apprRequestDTO = new GPlanApprListRequestDTO();
        apprRequestDTO.setPlanNumber(request.getPlanNumber());
        apprRequestDTO.setPlanRevision(request.getPlanRevision());
        apprRequestDTO.setBusinessUnit(request.getBusinessUnit());
        apprRequestDTO.setAuthorizedOnly(false);

        if (parentObject.getClass() == GRouteCode.class) {
            GRouteCode routeCode = (GRouteCode) parentObject;
            apprRequestDTO.setPlanItem("ROUTING");
            apprRequestDTO.setItemValue(routeCode.getRouteCode());
//            commented the following lines, since in the main screen these fields never populated
//            approvalData.setDateCompleted(routeCode.getDateModified());
//            approvalData.setCompletedBy(routeCode.getWhoModified());
        } else if (parentObject.getClass() == SnSpecInstructions.class) {
            SnSpecInstructions snSpecInstructions = (SnSpecInstructions) parentObject;
            apprRequestDTO.setPlanItem("INSTRUCTIONS");
            apprRequestDTO.setSpecInstSn(snSpecInstructions.getSpecInstSn());
        } else if (parentObject.getClass() == GOperation.class) {
            GOperation operationCode = (GOperation) parentObject;
            apprRequestDTO.setPlanItem("OPERATION CODE");
            apprRequestDTO.setItemValue(operationCode.getOperationCode());
        } else if (parentObject.getClass() == ManufacturingPlanDTO.class){
            ManufacturingPlanDTO plan = (ManufacturingPlanDTO) parentObject;
            apprRequestDTO.setPlanItem(null);
            approvalData.setDateCompleted(plan.getDateModified());
            approvalData.setCompletedBy(plan.getWhoModified());
        }

        GPlanApprListResponseDTO apprResponseDTO = getGPlanApprovalList(apprRequestDTO);
        
        attachmentList = new ArrayList<>(); 
        attachmentList.size();// To fix lint issue

        approvalData.setApprovalList(apprResponseDTO.getGPlanApprList());
    }

    private List<MfgOperationCodeForReportDTO> getOperationCodeDataForReport(Long planNumber, Long planRevision, List<String> businessUnits) {
        List<GOperation> operationCodes = operationDAO.getActiveOperationListByPlanNumber(planNumber, planRevision, businessUnits);
        List<MfgOperationCodeForReportDTO> operationCodeData = new ArrayList<>();
        for (GOperation operation: operationCodes) {
            GOperationExt gOperatoinExt = operationDAO.getOperationCodeExtensionForPlanNumber(operation);
            MfgOperationCodeForReportDTO operationCodeForReport = new MfgOperationCodeForReportDTO();
            BeanUtils.copyProperties(operation, operationCodeForReport, new String[]{ "GOperationHistPk" });
            BeanUtils.copyProperties(gOperatoinExt, operationCodeForReport);
            
            GUiCustomRecords latestCustomRecord = customElementDAO.getMaxVersionedCustomRecord(operation.getGOperationPk(), operation.getRevision(), "SN");
            if (!isNull(latestCustomRecord)) {
                operationCodeForReport.setDataCaptureAuditRevision(latestCustomRecord.getRevision());
                operationCodeForReport.setDataCaptureDateModified(latestCustomRecord.getDateModified());
                operationCodeForReport.setDataCaptureWhoModified(latestCustomRecord.getWhoModified());
            }
            
            List<OperationSkillRelationDTO> operationSkillRelationList = operationDAO.getOperationSkillRelationList(operation.getOperationCode(), planNumber, planRevision, businessUnits).getOpSkillRelationList();
            List<MfgOperationSkillDefectForReportDTO> skillRelationListForReport = new ArrayList<>();
            if (!isNull(operationSkillRelationList) && operationSkillRelationList.size() > 0) {
                for (OperationSkillRelationDTO skillRelation : operationSkillRelationList) {
                    MfgOperationSkillDefectForReportDTO skillRelationForReport = new MfgOperationSkillDefectForReportDTO(skillRelation.getgOperationToSkill().getSkillLevel(), skillRelation.getSkillDesc(), skillRelation.getgOperationToSkill().getBusinessUnit());
                    skillRelationListForReport.add(skillRelationForReport);
                }
            }
            operationCodeForReport.setSkillLevelRelationData(skillRelationListForReport);
            
            List<OperationDefectRelationDTO> defectRelationList = operationDAO.getOperationDefectRelationList(operation.getOperationCode(), planNumber, planRevision, businessUnits).getDefectRelationList();
            List<MfgOperationSkillDefectForReportDTO> defectRelationListForReport = new ArrayList<>();
            if (!isNull(defectRelationList) && defectRelationList.size() > 0) {
                for (OperationDefectRelationDTO defectRelation : defectRelationList) {
                    MfgOperationSkillDefectForReportDTO defectRelationForReport = new MfgOperationSkillDefectForReportDTO(defectRelation.getgOperationDefect().getDefectCode(), defectRelation.getDefectCodeDesc(), defectRelation.getgOperationDefect().getBusinessUnit());
                    defectRelationListForReport.add(defectRelationForReport);
                }
            }
            operationCodeForReport.setDefectCodeRelationData(defectRelationListForReport);
            
            operationCodeData.add(operationCodeForReport);
        }
        return operationCodeData;
    }
    
    private JRBeanCollectionDataSource fillManufacturingPlanPlanHeaderData(GetManufacturingPlanReportRequestDTO request, StringBuilder planComments,
                                                                           StringBuilder changeComments, ManufacturingPlanReportApprovalDTO planApproval,
                                                                           List<String> businessUnits, List <AttachmentRequestDTO> attachmentList,
                                                                           PageHeaderInfoMfgPlanReportDTO mfgPlanPageHeaderInfo) {
        JRBeanCollectionDataSource manufacturingPlanDataSource = null;
        ManufacturingPlanDTO manufacturingPlan = manufacturingPlanDAO.getManufacturingPlanForReport(request.getPlanNumber(), request.getPlanRevision(), request.getBusinessUnit(), businessUnits);
        if (!isNull(manufacturingPlan)) {
            String planComment = getMemoHtmlForModule(manufacturingPlan.getPlanCommentsMtsn(), manufacturingPlan.getBusinessUnit());
            String changeComment = getMemoHtmlForModule(manufacturingPlan.getChangeCommentsMtsn(), manufacturingPlan.getBusinessUnit());
            if (!isNullorEmpty(planComment)) {
                planComments.append(planComment);
            }
            if (!isNullorEmpty(changeComment)) {
                changeComments.append(changeComment);
            }
            manufacturingPlanDataSource = reportService.convertSingleObjectToJRBeanCollection(manufacturingPlan);
            fillManufacturingPlanGenericApprovalData(planApproval, request, manufacturingPlan, attachmentList);
            populateStepAndSubStepOrderFieldsForApprovalData(planApproval);
            populatePageHeaderInfo(manufacturingPlan, mfgPlanPageHeaderInfo);
        }
        return manufacturingPlanDataSource;
    }

    private boolean sameOperationCode(MfgOperationCodeForReportDTO currentRevOpCode, MfgOperationCodeForReportDTO prevRevOpCode) {
        return currentRevOpCode.getOperationCode().equals(prevRevOpCode.getOperationCode());
    }

    private int getOpCodePositionInTheCurrentRevList(List<MfgOperationCodeForReportDTO> operationCodeData, MfgOperationCodeForReportDTO oldOperationCodeData) {
        for(int i=0; i< operationCodeData.size();i++){
            if(sameOperationCode(operationCodeData.get(i), oldOperationCodeData)) {
                return i;
            }
        }
        return -1;
    }

    private List<String> getIgnorePropertiesForOperationCodes() {
        List<String> ignoreProperties = new ArrayList<>();
        ignoreProperties.add("skillLevelRelationData");
        ignoreProperties.add("defectCodeRelationData");
        ignoreProperties.add("isWas");
        ignoreProperties.add("deleted");
        ignoreProperties.add("whoModified");
        ignoreProperties.add("dateModified");
        ignoreProperties.add("revision");
        ignoreProperties.add("planNumber");
        ignoreProperties.add("planRevision");
        ignoreProperties.add("planApprovalStatus");
        ignoreProperties.add("approvalWhoModified");
        ignoreProperties.add("approvalMtsn");
        ignoreProperties.add("attachGrpAppr");
        ignoreProperties.add("approvalDateModified");
        ignoreProperties.add("dataCaptureWhoModified");
        ignoreProperties.add("dataCaptureAuditRevision");
        ignoreProperties.add("dataCaptureDateModified");

        return ignoreProperties;
    }

    private List<MfgOperationCodeForReportDTO> mergeOldPlanRevisionDataWithCurrentOperation(GetManufacturingPlanReportRequestDTO request,
                                                          List<MfgOperationCodeForReportDTO> currentPlanRevOperationCodeDataList , List<String> businessUnits) throws Exception{
        if(currentPlanRevOperationCodeDataList == null) {
            currentPlanRevOperationCodeDataList = new ArrayList<>();
        }
        List<MfgOperationCodeForReportDTO> operationCodeDataListPrevPlanRev = getOperationCodeDataForReport(request.getPlanNumber(), request.getPlanRevision() - 1, businessUnits);
        List<MfgOperationCodeForReportDTO> operationCodeListForReport = new ArrayList<>();
        for(MfgOperationCodeForReportDTO prevPlanRevOperationCode : operationCodeDataListPrevPlanRev) {
            int index = getOpCodePositionInTheCurrentRevList(currentPlanRevOperationCodeDataList, prevPlanRevOperationCode);
            if(index == -1) {
                prevPlanRevOperationCode.setIsWas("WAS");
                operationCodeListForReport.add(prevPlanRevOperationCode);
                prevPlanRevOperationCode.setDeleted(true);
            } else {
                if(utilDAO.compareTwoSameDomainObject(currentPlanRevOperationCodeDataList.get(index), prevPlanRevOperationCode, getIgnorePropertiesForOperationCodes())) { // Same Operation with prev Plan needs to be ignored.
                    currentPlanRevOperationCodeDataList.get(index).setIsWas("N/A");
                } else {
                    currentPlanRevOperationCodeDataList.get(index).setIsWas("IS");
                    operationCodeListForReport.add(currentPlanRevOperationCodeDataList.get(index));
                    prevPlanRevOperationCode.setIsWas("WAS");
                    operationCodeListForReport.add(prevPlanRevOperationCode);
                }
            }

        }

        for(MfgOperationCodeForReportDTO currentPlanRevOpCode : currentPlanRevOperationCodeDataList) {
            if(isNullorEmpty(currentPlanRevOpCode.getIsWas())) {
                currentPlanRevOpCode.setIsWas("IS");
                operationCodeListForReport.add(currentPlanRevOpCode);
            }
        }
        return operationCodeListForReport;

    }

    private boolean isOperationSelected(MfgOperationCodeForReportDTO opCode, List<OperationStepForFilter> selectedOperations){
        for(OperationStepForFilter opStep: selectedOperations){
            if(opCode.getOperationCode().equals(opStep.getOperationCode())) {
                return true;
            }
        }
        return false;
    }

    private void removeUnselectedActiveOperationData(GetManufacturingPlanReportRequestDTO request, List<MfgOperationCodeForReportDTO> operationCodeData) {
        for(int i = 0; i < operationCodeData.size(); i++) {
            if(!isOperationSelected(operationCodeData.get(i), request.getSelectedRouteOpSteps()) && !operationCodeData.get(i).isDeleted()) {
                operationCodeData.remove(i);
                i--;
            }
        }
    }
    
    private JRBeanCollectionDataSource fillManufacturingPlanOperationData(GetManufacturingPlanReportRequestDTO request, List<String> businessUnits) throws Exception {
        JRBeanCollectionDataSource response = null;
        if(!request.getPrintOpCodeDetail()) {
            return null;
        }
        List<MfgOperationCodeForReportDTO> operationCodeData = getOperationCodeDataForReport(request.getPlanNumber(), request.getPlanRevision(), businessUnits);
        if(request.getIsWasReport()) {
            operationCodeData = mergeOldPlanRevisionDataWithCurrentOperation(request, operationCodeData,businessUnits);
        }
        if(!isNull(request.getSelectedRouteOpSteps()) && !request.getSelectedRouteOpSteps().isEmpty()){
            removeUnselectedActiveOperationData(request, operationCodeData);
        }

        if (!isNull(operationCodeData) && operationCodeData.size() > 0) {
            for (MfgOperationCodeForReportDTO operationCode: operationCodeData) {
                operationCode.convertOperationMethodKeyToValue();
            }
            response = new JRBeanCollectionDataSource(operationCodeData);
        }
        return response;
    }

    private boolean isSpecificInstructionSelected(SnSpecInstructionsReportDTO currentSpecificIns, List<OperationStepForFilter> selectedOpSteps) {
        for(OperationStepForFilter selectedOpStep: selectedOpSteps) {
            if(Long.valueOf(selectedOpStep.getStepOrder()).equals(currentSpecificIns.getStepOrder()) &&
                    selectedOpStep.getStepOrderSub().equals(currentSpecificIns.getStepOrderSub())) {
                return true;
            }
        }
        return false;
    }

    private void removeUnselectedActiveSpecificInstructionData(List<SnSpecInstructionsReportDTO> specificInstructions, List<OperationStepForFilter> selectedOperationStep) {
        for(int i = 0; i < specificInstructions.size(); i++) {
            if(!isSpecificInstructionSelected(specificInstructions.get(i), selectedOperationStep) && !specificInstructions.get(i).isDeleted()) {
                specificInstructions.remove(i);
                i--;
            }
        }
    }
    
    private JRBeanCollectionDataSource fillManufacturingPlanSpecificInstructionData(GetManufacturingPlanReportRequestDTO request, List<String> businessUnits) throws SQLException {
        JRBeanCollectionDataSource response = null;
        if(!request.getPrintSpecificInsDetail()) {
            return null;
        }
        List<SnSpecInstructionsReportDTO> specificInstructionData = new ArrayList<>();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(userInfo.getBusinessUnit());
        List<SnSpecInstructions> specificInstructionList = manufacturingPlanDAO.getSpecificInstructiosForPlan(request.getPlanNumber(), request.getPlanRevision(), businessUnits, true, snSetup.getSubstWorkOrder());
        Collections.sort(specificInstructionList, SnSpecInstructions.snSpecInstrucComparatorByStepSubStep);
        if (!request.getIsWasReport()) {
            specificInstructionData = populateSpecificInstructionDTO(specificInstructionList, null, false);
        } else if(request.getPlanRevision() > 1){
            specificInstructionData = getSpecificInstructionDTOForIsWasReport(request, specificInstructionList, businessUnits);
        }
        //specificInstructionData.get(2).getSpecInstructionEditorDTO().get(3).setText("");
        if(!isNull(request.getSelectedRouteOpSteps()) && !request.getSelectedRouteOpSteps().isEmpty()){
            removeUnselectedActiveSpecificInstructionData(specificInstructionData, request.getSelectedRouteOpSteps());
        }
        if(!specificInstructionData.isEmpty()){
            response = new JRBeanCollectionDataSource(specificInstructionData);
        }
        return response;
    }

    private List<SnSpecInstructionsReportDTO> getSpecificInstructionDTOForIsWasReport(GetManufacturingPlanReportRequestDTO request,
                                                                                      List<SnSpecInstructions> currentSpecificInstructionList, List<String> businessUnits) throws SQLException {
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(userInfo.getBusinessUnit());
        List<SnSpecInstructions> previousSpecificInstructionList = manufacturingPlanDAO.getSpecificInstructiosForPlan(request.getPlanNumber(), request.getPlanRevision() - 1, businessUnits, true, snSetup.getSubstWorkOrder());
        List<SnSpecInstructions> currentSpecificInstructionWithFirstRevision = manufacturingPlanDAO.getSpecificInstructionWithFirstRevisionForPlan(request.getPlanNumber(), request.getPlanRevision(), businessUnits);
        List<SnSpecInstructionsReportDTO> specificInstructionList = new ArrayList<>();
        List<SnSpecInstructions> deletedSpecificInstruction = getDeleteSpecificInstructionList(currentSpecificInstructionList, currentSpecificInstructionWithFirstRevision, businessUnits);
        specificInstructionList.addAll(populateSpecificInstructionDTO(deletedSpecificInstruction, "WAS", true));
        specificInstructionList.addAll(getEditedSpecificInstructionList(currentSpecificInstructionList, previousSpecificInstructionList, businessUnits));
        sortSpecificInstruction(specificInstructionList);
        return specificInstructionList;
    }

    private void sortSpecificInstruction(List<SnSpecInstructionsReportDTO> specificInstructionList){
        Collections.sort(specificInstructionList, (specIns1, specIns2) -> {
            int comparison;
            comparison = Math.toIntExact(specIns1.getStepOrder() - specIns2.getStepOrder());
            if (comparison == 0) {
                comparison = Math.toIntExact(specIns1.getStepOrderSub() - specIns2.getStepOrderSub());
            }
            return comparison;
        });
    }


    private List<SnSpecInstructionsReportDTO> getEditedSpecificInstructionList(List<SnSpecInstructions> currentSpecificInstructionList, List<SnSpecInstructions> previousSpecificInstructionList, List<String> businessUnits) throws SQLException {
        Map<String, Boolean> previousSpecificInstructionMap = populateSpecificInstructionMapFromList(previousSpecificInstructionList);
        List<SnSpecInstructions> editedSnSpecInstructionList = new ArrayList<>();
        List<SnSpecInstructions> prevPlanRevSnSpecInstructionThatWasEdited = new ArrayList<>();
        List<String> editedPrevPlanRevKey = new ArrayList<>();
        for(SnSpecInstructions snSpecInstructions : currentSpecificInstructionList) {
            String currentRevisionKey = getSpecificInstructionMapKey(snSpecInstructions);
            SnSpecInstructions snSpecInstructionsAtFirstRevision = manufacturingPlanDAO.getSnSpecificInstructionAtFirstRevision(snSpecInstructions, businessUnits);
            String firstRevisionKey = getSpecificInstructionMapKey(snSpecInstructionsAtFirstRevision);
            if(!currentRevisionKey.equals(firstRevisionKey) && !previousSpecificInstructionMap.containsKey(firstRevisionKey)) { // New Instruction but edited
                editedSnSpecInstructionList.add(snSpecInstructions);
            } else if(!currentRevisionKey.equals(firstRevisionKey) && previousSpecificInstructionMap.containsKey(firstRevisionKey)) { //Prev Instruction Edited
                editedSnSpecInstructionList.add(snSpecInstructions);
                editedPrevPlanRevKey.add(firstRevisionKey);
            } else if(currentRevisionKey.equals(firstRevisionKey) && !previousSpecificInstructionMap.containsKey(firstRevisionKey)) { // new Instruction with no edit
                editedSnSpecInstructionList.add(snSpecInstructions);
            }
        }

        for(SnSpecInstructions snSpecInstructions: previousSpecificInstructionList) {
            String prevPlanRevInstructionKey = getSpecificInstructionMapKey(snSpecInstructions);
            if(editedPrevPlanRevKey.contains(prevPlanRevInstructionKey)) {
                prevPlanRevSnSpecInstructionThatWasEdited.add(snSpecInstructions);
            }
        }

        List<SnSpecInstructionsReportDTO> mergedEditedAndPrevPlanRevInstructions = new ArrayList<>();
        mergedEditedAndPrevPlanRevInstructions.addAll(populateSpecificInstructionDTO(editedSnSpecInstructionList, "IS", false));
        mergedEditedAndPrevPlanRevInstructions.addAll(populateSpecificInstructionDTO(prevPlanRevSnSpecInstructionThatWasEdited, "WAS", false));
        return mergedEditedAndPrevPlanRevInstructions;
    }

    private  List<SnSpecInstructions> getDeleteSpecificInstructionList(List<SnSpecInstructions> currentSpecificInstructionList,
                                                                                List<SnSpecInstructions> currentSpecificInstructionWithFirstRevision,
                                                                                List<String> businessUnits) {
        Map<String, Boolean> currentSpecificInstructionWithFirstRevisionMap = populateSpecificInstructionMapFromList(currentSpecificInstructionWithFirstRevision);
        List<SnSpecInstructions> deletedSnSpecInstructionList = new ArrayList<>();
        for(SnSpecInstructions snSpecInstructions : currentSpecificInstructionList) {
            SnSpecInstructions snSpecInstructionsAtFirstRevision = manufacturingPlanDAO.getSnSpecificInstructionAtFirstRevision(snSpecInstructions, businessUnits);
            String key = getSpecificInstructionMapKey(snSpecInstructionsAtFirstRevision);
            currentSpecificInstructionWithFirstRevisionMap.remove(key);
        }

        for(SnSpecInstructions snSpecInstructions :  currentSpecificInstructionWithFirstRevision) {
            String key = getSpecificInstructionMapKey(snSpecInstructions);
            if(currentSpecificInstructionWithFirstRevisionMap.containsKey(key)) {
                deletedSnSpecInstructionList.add(snSpecInstructions);
            }
        }
        return deletedSnSpecInstructionList;
    }


    private String getSpecificInstructionMapKey (SnSpecInstructions snSpecInstructions) {
        return snSpecInstructions.getStepOrder() +
                ":" + snSpecInstructions.getStepOrderSub() +
                ":"+ snSpecInstructions.getOperationCode() +
                ":" + snSpecInstructions.getRouteCode() +
                ":" + snSpecInstructions.getRouteNumber()  +
                ":" + snSpecInstructions.getMrpRouteRev() +
                ":" + snSpecInstructions.getAttachmentGrp() +
                ":"+ snSpecInstructions.getAttachmentGrpViewable() +
                ":" + snSpecInstructions.getSpecInstMtsn() +
                ":" + snSpecInstructions.getBusinessUnit() +
                ":" + snSpecInstructions.getPartNumber() +
                ":" + snSpecInstructions.getWorkOrder() +
                ":" + snSpecInstructions.getPartRevision() +
                ":" + snSpecInstructions.getAlternate();
    }


    private Map<String, Boolean> populateSpecificInstructionMapFromList(List<SnSpecInstructions> specificInstructionList) {
        Map<String, Boolean> map = new HashMap<>();
        for(SnSpecInstructions snSpecInstructions : specificInstructionList) {
            String key = getSpecificInstructionMapKey(snSpecInstructions);
            map.put(key, true);
        }
        return map;
    }

    private List<SnSpecInstructionsReportDTO> populateSpecificInstructionDTO(List<SnSpecInstructions> specificInstructionList, String isWasValue, boolean isDeleted) throws SQLException {
        List<SnSpecInstructionsReportDTO> specificInstructionData = new ArrayList<>();
        for(SnSpecInstructions specInstructions : specificInstructionList){
            SnSpecInstructionsReportDTO specInstructionsReportDTO = new SnSpecInstructionsReportDTO();
            copyProperties(specInstructions, specInstructionsReportDTO);
            String specInstComment = getTextForMfgReport(specInstructionsReportDTO.getSpecInstMtsn(), specInstructionsReportDTO.getBusinessUnit());
            List<MemoTextForReportDTO> memoTextForReportDTOList = utilService.getMemoTextForReportDTO(specInstComment);
            CustomElementGetRequestDTO customElementGetRequest = new CustomElementGetRequestDTO(specInstructions.getSnSpecInstructionsPk(),
                    specInstructions.getSpecInstRev(), specInstructions.getBusinessUnit(), "SNS", "specificInstructions");
            CustomElementGetResponseDTO customElementResponse = customDataCaptureService.getElementsByCustomRecord(customElementGetRequest);
            GOperation operationRecord = getOperationOfSpecificInstruction(specInstructions);
            long operationPkForOperationTimeLapse = 0;
            if (operationRecord != null) {
                operationPkForOperationTimeLapse = operationRecord.getGOperationPk();
                specInstructionsReportDTO.setOperationDesc(operationRecord.getOperationDesc());
            }

            List<SpecificInstructionEditorDTO> specificInstructionEditorDTOList = reportService.prepareTextImageAndCustomDataOfSpecificInstForReport(memoTextForReportDTOList,
                    customElementResponse, operationPkForOperationTimeLapse, "manufacturingPlanReport");
            specInstructionsReportDTO.setSpecInstructionEditorDTO(specificInstructionEditorDTOList);
            specInstructionsReportDTO.setDeleted(isDeleted);
            specInstructionsReportDTO.setIsWas(isWasValue);
            specificInstructionData.add(specInstructionsReportDTO);
        }
        return specificInstructionData;
    }
    
    private JRBeanCollectionDataSource fillManufacturingPlanSummaryChangeData(GetManufacturingPlanReportRequestDTO request, List<String> businessUnits) {
        List <GManufacturingChangeRecord> summaryChangeData = manufacturingPlanDAO.getSummaryChangeEventRecord(request.getPlanNumber(), request.getPlanRevision(), businessUnits, null);
        if (!isNull(summaryChangeData) && summaryChangeData.size() > 0) {
            for (GManufacturingChangeRecord summaryChangeRecord: summaryChangeData) {
                summaryChangeRecord.convertChangeEventKeyToValue();
            }
        }
        return new JRBeanCollectionDataSource(summaryChangeData);
    }
    
    private void deleteOperationRelations(GOperation gOp, List<Object> objectsToDelete, List<String> businessUnitList) {
        List<GOperationToSkill> skillList = operationDAO.getOperationToSkillList(gOp.getOperationCode(), gOp.getPlanNumber(),  gOp.getPlanRevision(), businessUnitList);
        if (!isNull(skillList) && skillList.size() > 0) {
            objectsToDelete.addAll(skillList);
        }
        List<GOperationToSnDefect> defectList = operationDAO.getOperationToDefectList(gOp.getOperationCode(), gOp.getPlanNumber(),  gOp.getPlanRevision(), businessUnitList);
        if (!isNull(defectList) && defectList.size() > 0) {
            objectsToDelete.addAll(defectList);
        }
    }

    public SaveWorkOrderResponseDTO copyStepsToWorkOrder(CopyStepsToWorkOrderRequestDTO req) throws Throwable {
        SaveWorkOrderResponseDTO response = new SaveWorkOrderResponseDTO();

        if (("workOrder".equals(req.getCopyStepsFrom()) && (req.getWoStepsToCopy() == null || req.getWoStepsToCopy().isEmpty())) ||
                ("routing".equals(req.getCopyStepsFrom()) && (req.getRouteStepsToCopy() == null || req.getRouteStepsToCopy().isEmpty()))) {
            throw new RuntimeException("NO_VALID_STEPS_TO_ADD");
        }

        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        GWorkOrders workOrder = req.getWorkOrder();
        //Sending workOrderRevision = -1 from Work Instruction screen so that
        //Work order can be update by latest revision
        if(workOrder.getWorkOrderRevision() < 0) {
            workOrder.setWorkOrderRevision(workOrderDAO.getMaxWorkOrderRevision(workOrder.getWorkOrder(), workOrder.getBusinessUnit()));
        }

        List<GWorkOrderOperationSteps> oldWoSteps = workOrderDAO.getGWorkOrderOperationStepsWithoutAlternateCheck(
                workOrder.getWorkOrder(),
                workOrder.getBusinessUnit(),
                workOrder.getRouteRev());

        Date now = dateUtils.getCurrentDBDate();

        workOrder.setRouteRev(workOrder.getRouteRev() + 1);
        workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision() + 1);
        workOrder.setDateModifiedRouting(now);
        workOrder.setWhoModifiedRouting(userInfo.getLoginId());
        workOrderDAO.saveGWorkOrders(workOrder);

        List<GWorkOrderOperationSteps> stepListToCopy = new ArrayList<>();
        List<GRouteOperationSteps> addsteps = req.getRouteStepsToCopy();
        List<GRouteOperationSteps> initAddsteps = req.getInitRouteStepsToCopy();

        if ("routing".equals(req.getCopyStepsFrom())) {
            for (GRouteOperationSteps addStep : addsteps) {
                GWorkOrderOperationSteps newStep = new GWorkOrderOperationSteps();
                copyProperties(addStep, newStep);
                stepListToCopy.add(newStep);
            }
        } else {
            stepListToCopy = req.getWoStepsToCopy();
        }

        for (GWorkOrderOperationSteps oldStep: stepListToCopy) {
            GWorkOrderOperationSteps newStep = new GWorkOrderOperationSteps();
            copyProperties(oldStep, newStep);
            newStep.setFromHost("F");

            for(GWorkOrderOperationSteps oldWoStep: oldWoSteps) {
                if(newStep.getStepOrder() == oldWoStep.getStepOrder() && newStep.getStepOrderSub() == oldWoStep.getStepOrderSub()) {
                    newStep.setGroupId(oldWoStep.getGroupId());
                    newStep.setFromHost(oldWoStep.getFromHost());
                    break;
                }
            }

            GOperation operation = operationDAO.getOperation(newStep.getOperationCode(),
                    newStep.getPlanNumber(),
                    newStep.getPlanRevision(),
                    businessUnitList);

            if(operation == null) {
                // if not found then it is a common operation
                // the plan number in step is used to identify route code
                // but in work order step it is used to identify operation
                newStep.setPlanNumber(0);
                newStep.setPlanRevision(0);
            }

            newStep.setWhoModifiedStep(userInfo.getLoginId());
            newStep.setDateModifiedStep(now);
            newStep.setRouteRev(workOrder.getRouteRev());
            newStep.setChangeEventNum(workOrder.getChangeEventNum());
            newStep.setStepSn(0L);

            newStep.setWorkOrder(workOrder.getWorkOrder());
            newStep.setBusinessUnit(workOrder.getBusinessUnit());
            newStep.setRStatus("A");
            newStep.setGWorkOrderOperStepsPk(0);
            newStep.setStepOrderMtsn(0);
            newStep.setStepOrderAttachmentGrp(0);
            newStep.setPlanApprovalStatus("NEW");
            if(null != newStep.getAltOperation() && "Y".equals(newStep.getAltOperation())){
                newStep.setOperationStatus("A");
            } else {
                newStep.setOperationStatus("W");
            }
            if(newStep.getQtyAccepted() == null) {
                newStep.setQtyAccepted(BigDecimal.ZERO);
            }
            if(newStep.getQtyScrap() == null) {
                newStep.setQtyScrap(BigDecimal.ZERO);
            }
            if(newStep.getQtyNcr() == null) {
                newStep.setQtyNcr(BigDecimal.ZERO);
            }
            if(newStep.getQtyMfg() == null) {
                newStep.setQtyMfg(BigDecimal.ZERO);
            }

            long stepOrder = 0;
            long stepOrderSub = 0;

            GWorkOrders copyFromWorkOrder = workOrderDAO.getGWorkOrder(oldStep.getWorkOrder(), businessUnitList);

            if ("workOrder".equals(req.getCopyStepsFrom())) {
                for(GWorkOrderOperationSteps initAddstep : req.getInitWoStepsToCopy()){
                    if(initAddstep.getGWorkOrderOperStepsPk() == oldStep.getGWorkOrderOperStepsPk()){
                        stepOrder = initAddstep.getStepOrder();
                        stepOrderSub = initAddstep.getStepOrderSub();
                        break;
                    }
                }
                cloneSpecInstWithDataSegmentIntoWorkOrder(oldStep, newStep, copyFromWorkOrder, workOrder, now, businessUnitList, stepOrder, stepOrderSub, true);
            }else{
                long gRouteOperationStepsPk = 0;
                for(GRouteOperationSteps addstep : addsteps){
                    if(addstep.getStepOrder() == newStep.getStepOrder() && addstep.getStepOrderSub() == newStep.getStepOrderSub()){
                        gRouteOperationStepsPk = addstep.getGRouteOperationStepsPk();
                        break;
                    }
                }

                for(GRouteOperationSteps initAddstep : initAddsteps){
                    if(initAddstep.getGRouteOperationStepsPk() == gRouteOperationStepsPk && (initAddstep.getStepOrder() != newStep.getStepOrder() || initAddstep.getStepOrderSub() != newStep.getStepOrderSub())){
                        stepOrder = initAddstep.getStepOrder();
                        stepOrderSub = initAddstep.getStepOrderSub();
                        break;
                    }
                }

                cloneSpecInstWithDataSegmentIntoWorkOrder(oldStep, newStep, copyFromWorkOrder, workOrder, now, businessUnitList, stepOrder, stepOrderSub, false);
            }

            workOrderDAO.saveGWorkOrderOperationSteps(newStep, true);
        }

        List<WoOpStepResultDTO> WoOpStepRelList = workOrderDAO.getWorkOrderOpStepRelationWithOperationPlan(workOrder.getWorkOrder(),
                workOrder.getBusinessUnit(), businessUnitList, workOrder.getRouteRev());
        response.setWorkOrder(workOrder);
        response.setWoOperationStepsList(workOrderSerive.getWoOpStepRelText(WoOpStepRelList));
        return response;
    }

    public void cloneSpecInstWithDataSegmentIntoWorkOrder(GWorkOrderOperationSteps oldStep, GWorkOrderOperationSteps newStep, GWorkOrders copyFromWorkOrder,
                                                          GWorkOrders copyToWorkOrder, Date now, List<String> businessUnitList, long stepOrder, long stepOrderSub, boolean isCopyFromWorkOrder) throws Throwable {
        if(stepOrder == 0 && stepOrderSub == 0){
            stepOrder = oldStep.getStepOrder();
            stepOrderSub = oldStep.getStepOrderSub();
        }

        List<SnSpecInstructions> instructionList = new ArrayList<>();

        if (isCopyFromWorkOrder) {
            WorkInstructionListRequestDTO request = new WorkInstructionListRequestDTO(oldStep.getOperationCode(), copyFromWorkOrder.getPartNumber(), copyFromWorkOrder.getPartRevision(), copyFromWorkOrder.getWorkOrder(), oldStep.getBusinessUnit(), stepOrder, stepOrderSub, oldStep.getPlanNumber(), oldStep.getPlanRevision(), false);
            if(oldStep.getGOperationHistPk() != null && oldStep.getGOperationHistPk() != 0) {
                request.setGOperationHistPk(oldStep.getGOperationHistPk());
            }
            WorkInstructionListResponseDTO responseDTO = shopFloorService.getWorkInstructionList(request);
            if (responseDTO != null) {
                instructionList = responseDTO.getSpecInstructionList();
            }
        } else {
            boolean isEmptyPlanNumber = oldStep.getPlanNumber() == 0;
            instructionList = manufacturingPlanDAO.getSpecificInstructionsWithNoWorkOrderForPlan(oldStep.getPlanNumber(), oldStep.getPlanRevision(), businessUnitList, oldStep.getOperationCode(), null,isEmptyPlanNumber,stepOrder, stepOrderSub, isEmptyPlanNumber);
        }
        
        // preparing new instructions to clone
        List<SnSpecInstructions> instListToClone = new ArrayList<>();
        Map<Long, SnSpecInstructions> instructionRelList = new HashMap<>();
        if (instructionList != null && !instructionList.isEmpty()) {
            for (SnSpecInstructions instruction : instructionList) {
                SnSpecInstructions copiedSnSpecInstruction = getCopiedSnSpecInstruction(instruction, copyToWorkOrder, "NEW", now, instructionRelList);
                copiedSnSpecInstruction.setStepOrder(oldStep.getStepOrder());
                copiedSnSpecInstruction.setStepOrderSub(oldStep.getStepOrderSub());
                copiedSnSpecInstruction.setPlanNumber(newStep.getPlanNumber());
                copiedSnSpecInstruction.setPlanRevision(newStep.getPlanRevision());
                instListToClone.add(copiedSnSpecInstruction);
            }
        }

        // filtering duplicate instructions
        SFEInstructionDataRequestDTO req = new SFEInstructionDataRequestDTO(
                newStep.getOperationCode(), copyToWorkOrder.getPartNumber(), copyToWorkOrder.getPartRevision(),
                copyToWorkOrder.getWorkOrder(), newStep.getStepOrder(), newStep.getStepOrderSub(), newStep.getBusinessUnit());
        List<SnSpecInstructions> existingInstList = shopFloorDAO.getSpecificInstructionsByWo(req, businessUnitList);
        if (existingInstList == null) {
            existingInstList = new ArrayList<>();
        }

        List<SnSpecInstructions> dupInstList = new ArrayList<>();
        for (SnSpecInstructions newInst : instListToClone) {
            boolean isDuplicate = false;
            for (SnSpecInstructions oldInst : existingInstList) {
                if (
                        newInst.getOperationCode().equals(oldInst.getOperationCode()) &&
                        newInst.getWorkOrder().equals(oldInst.getWorkOrder()) &&
                        newInst.getPartNumber().equals(oldInst.getPartNumber()) &&
                        newInst.getPartRevision().equals(oldInst.getPartRevision()) &&
                        newInst.getPlanNumber().equals(oldInst.getPlanNumber()) &&
                        newInst.getPlanRevision().equals(oldInst.getPlanRevision()) &&
                        newInst.getStepOrder().equals(oldInst.getStepOrder()) &&
                        newInst.getStepOrderSub().equals(oldInst.getStepOrderSub()) &&
                        newInst.getBusinessUnit().equals(oldInst.getBusinessUnit())
                ) {
                    isDuplicate = true;
                    break;
                }
            }

            if (isDuplicate) {
                dupInstList.add(newInst);
                instructionRelList.remove(newInst.getSpecInstSn());
            } else {
                existingInstList.add(newInst);
            }
        }
        instListToClone.removeAll(dupInstList);

        // cloning instructions to work order
        if (!instListToClone.isEmpty()) {
            shopFloorDAO.saveOrUpdateSpecificInstructionList(instListToClone);
        }

        // cloning data segments associated with instructions
        for (Map.Entry<Long, SnSpecInstructions> entry : instructionRelList.entrySet()) {
            SnSpecInstructions newInst = snSpecInstDAO.getSpecificInstructionDetails(entry.getKey(), newStep.getBusinessUnit(), null);
            if (newInst != null) {
                updateSnInstructionsDataSegments(newInst, entry.getValue());
            }
        }
    }

    public boolean isGenericSpecificInstruction(SnSpecInstructions instruction) {
        return (instruction.getPartNumber() != null) && (!instruction.getPartNumber().equals("N/A"));
    }

    public void cloneSpecificInstructionsToPlanForOperationStep(GRouteOperationSteps step,
                                                                GManufacturingPlan toPlan,
                                                                GOperation origOperation,
                                                                List<SnSpecInstructions> instructionsList,
                                                                Map<Long,SnSpecInstructions> instructionRelList,
                                                                List<String> businessUnitList,
                                                                String routeCode,
                                                                Long routeNumber,
                                                                long stepOrder,
                                                                long stepOrderSub) {
        Date currentDBDate = dateUtils.getCurrentDBDate();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(toPlan.getBusinessUnit());
        List<SnSpecInstructions> existingSpecInstForCurrentPlan = manufacturingPlanDAO.getSpecificInstructionsForMfgPlan(
                step.getOperationCode(),
                step.getStepOrder(),
                step.getStepOrderSub(),
                toPlan.getPlanNumber(),
                toPlan.getPlanRevision(),
                toPlan.getPartNumber(),
                toPlan.getPartRevision(),
                null, // is not consistent to UI and also not part of the header, plan details would be enough in this case
                null, // is not consistent to UI and also not part of the header, plan details would be enough in this case
                businessUnitList,
                snSetup.getSubstWorkOrder() // might not occur, cause after a plan approved there is no way to edit the plan and wihout approve, a plan will not be applied to wo
        );
        if(existingSpecInstForCurrentPlan != null && !existingSpecInstForCurrentPlan.isEmpty()) {
            return;
        }

        boolean isCommonOperation = origOperation != null && "T".equals(origOperation.getCommonOperation());
        // 2 cases
        // 1. Step is being cloned from another plan to the toPlan, in that case we should clone instruction specific to that step
        // 2. Step is part of the toPlan and being added/edited by apply routes, in this case for common operation we should clone instruction associated to that operation's plan
        // Edge case: In copy steps if user selects the same route code having same plan details as of the toPlan, (copying self to self), in that case the existingSpecInstForCurrentPlan check is resolving the issue of duplicating/inserting incorrect instructions
        boolean stepIsAlreadyRelatedToTheToPlan = step.getPlanNumber().equals(toPlan.getPlanNumber()) && step.getPlanRevision().equals(toPlan.getPlanRevision());
        boolean usePlanNumberOfOperation = isCommonOperation && (step.getPlanNumber().equals(0L) || stepIsAlreadyRelatedToTheToPlan);

        if(stepOrder == 0 && stepOrderSub == 0){
            stepOrder = step.getStepOrder();
            stepOrderSub = step.getStepOrderSub();
        }
        Long planNumber = usePlanNumberOfOperation ? origOperation.getPlanNumber(): step.getPlanNumber();
        Long planRevision = usePlanNumberOfOperation ? origOperation.getPlanRevision(): step.getPlanRevision();
        if (planNumber == 0 && planRevision == 0) {
            return;
        }
        List <SnSpecInstructions> instructions = manufacturingPlanDAO.getSpecificInstructionsWithNoWorkOrderForPlan(
                planNumber,
                planRevision,
                businessUnitList,
                step.getOperationCode(),
                null,
                step.getPlanNumber().equals(0L) || usePlanNumberOfOperation,
                stepOrder,
                stepOrderSub,
                step.getPlanNumber().equals(0L) || usePlanNumberOfOperation);
        if ((instructions == null || instructions.isEmpty()) && stepIsAlreadyRelatedToTheToPlan) {
            return;
        }
        boolean cloneOnlyGenericInstructions = false; // instructions with PN = N/A or NULL
        boolean cloneOnyInstructionsMatchedWithTargetPlan = false;
        if(step.getPlanNumber() == null || step.getPlanNumber().equals(0L)) { // if plan 0 operation code, ref: TQ-2534
            for(SnSpecInstructions inst : instructions) {
                if(inst.getPartNumber() != null
                        && toPlan.getPartNumber() != null // should not be a case; might happen if the toPlan is a mock object
                        && inst.getPartNumber().equals(toPlan.getPartNumber())) {
                    cloneOnyInstructionsMatchedWithTargetPlan = true;
                    break;
                }
            }
            cloneOnlyGenericInstructions = !cloneOnyInstructionsMatchedWithTargetPlan;
        }
        for(SnSpecInstructions instruction:instructions) {
            if (cloneOnlyGenericInstructions && isGenericSpecificInstruction(instruction)) {
                continue;
            }
            if (cloneOnyInstructionsMatchedWithTargetPlan
                    && (instruction.getPartNumber() == null || (!instruction.getPartNumber().equals(toPlan.getPartNumber())))
            ) {
                continue;
            }

            ZNextId zNextIdStepSN = gRouteCodeDAO.getNext("SN_SPEC_INSTRUCTIONS", instruction.getBusinessUnit(), "SPEC_INST_SN");
            SnSpecInstructions instCopy = new SnSpecInstructions();
            BeanUtils.copyProperties(instruction, instCopy);
            if(instructionRelList != null) {
                instructionRelList.put(zNextIdStepSN.getNextId(), instCopy);
            }
            instruction.setOperationCode(step.getOperationCode());
            instruction.setSpecInstSn(zNextIdStepSN.getNextId());
            instruction.setSnSpecInstructionsPk(0);
            instruction.setSpecInstRev(1);
            instruction.setPlanNumber(toPlan.getPlanNumber());
            instruction.setPlanRevision(toPlan.getPlanRevision());
            instruction.setPlanApprovalStatus("NEW");
            instruction.setRecordChanged("F");
            instruction.setWhoModified(userInfo.getLoginId());
            instruction.setDateModified(currentDBDate);
            instruction.setPartNumber(toPlan.getPartNumber());
            instruction.setPartRevision(toPlan.getPartRevision());
            instruction.setMrpRouteRev(toPlan.getMrpRouteRev());
            instruction.setAlternate(toPlan.getAlternate());
            instruction.setStepOrder(step.getStepOrder());
            instruction.setStepOrderSub(step.getStepOrderSub());
            instruction.setRouteCode(routeCode);
            instruction.setRouteNumber(routeNumber);
            instructionsList.add(instruction);
        }
    }

    private void convertOperationStepDataForMFGReport(List<GRouteOperationStepsDetailsDTO> routeOpRelList) {
        for(int idx=0; idx<routeOpRelList.size(); idx++){
            routeOpRelList.get(idx)
                    .setLaunchExternalType(getFullFormOperationMethod(routeOpRelList.get(idx).getLaunchExternalType()));
            switch(routeOpRelList.get(idx).getAltOperation()){
                case "Y":
                    routeOpRelList.get(idx).setAltOperation("Yes");
                    break;
                case "N":
                    routeOpRelList.get(idx).setAltOperation("No");
                default:
            }
        }
    }

    private String getFullFormOperationMethod(String opMethod){
        switch (opMethod){
            case "I":
                return "I = " + PropertyUtil.getString("IN_PROCESS_INSPECTION");
            case "S":
                return "S = " + PropertyUtil.getString("SIMPLE_TEST_INSPECTION");
            case "N":
                return "N = " + PropertyUtil.getString("NORMAL_MANUFACTURING");
            case "P":
                return "P = " + PropertyUtil.getString("PARENT_OPERATION");
            default:
                return null;
        }
    }

    private String getTextForMfgReport(Long mtsn, String businessUnit){
        return reportService.getTextForReport(mtsn, businessUnit, true, "SN", "A");
    }

    private boolean ignoreCloningSpecInstForThisOperation(GOperation operationCode) {
        return !isNull(operationCode) && "A".equals(operationCode.getRStatus()) && "T".equals(operationCode.getCommonOperation()) && "F".equals(operationCode.getCloneAssociatedSpecInst());
    }

    /**
     * will clone all instructions related to step to the plan based on the operation parameters
     *
     * 1. if the source step already has a plan number that is not zero and not equal to the target plan, then copy all instructions related to the source step and source plan despite of operation parameter check
     * 2. if source steps has plan that is same as the target plan and clone instruction is allowed for that operation, then if common then follow the point 2, if not common then will try to follow point 1 first and if no instructions then point 2
     * @param step the source operation step from which we are cloning the instructions
     * @param plan the target plan where we are cloning into
     * @param origOperation the operation that will be relate to the instruction
     * @param instructionsList the method will push the new instructions into this list as the method is not doing any database operation for instruction save/update
     * @param instructionRelList new instructions sn to the old source instruction
     * @param businessUnitList business unit list
     * @param routeCode route code of the plan
     * @param routeNumber route number of the plan
     */
    private void cloneSpecInstForCurrentOpStep(
            GRouteOperationSteps step,
            GManufacturingPlan plan,
            GOperation origOperation,
            List<SnSpecInstructions> instructionsList,
            Map<Long, SnSpecInstructions> instructionRelList,
            List<String> businessUnitList,
            String routeCode,
            Long routeNumber,
            long stepOrder,
            long stepOrderSub) {
        // Cases:
        // If cloning from another plan, then clone all instructions related to the source plan despite of the common operation check
        // If not and the operation is common, then cloning only if the operation allows
        boolean sourceNonZeroPlanIsDifferentFromToPlan = step.getPlanNumber() != 0 && (step.getPlanNumber() != plan.getPlanNumber() || step.getPlanRevision() != plan.getPlanRevision());
        if (sourceNonZeroPlanIsDifferentFromToPlan || !ignoreCloningSpecInstForThisOperation(origOperation)) {
            cloneSpecificInstructionsToPlanForOperationStep(step, plan, origOperation, instructionsList, instructionRelList, businessUnitList, routeCode, routeNumber, stepOrder, stepOrderSub);
        }
    }

    private void populateOpStepToGroupIdMapFromWo(GWorkOrders workOrder, Map<String, Long> opStepToGroupIdMap) {
        List<GWorkOrderOperationSteps> oldWoSteps = workOrderDAO.getGWorkOrderOperationStepsWithoutAlternateCheck(
                workOrder.getWorkOrder(),
                workOrder.getBusinessUnit(),
                workOrder.getRouteRev());
        for(GWorkOrderOperationSteps oldStep : oldWoSteps) {
            String opStepKey = oldStep.getOperationCode() + oldStep.getStepOrder() + oldStep.getStepOrderSub();
            opStepToGroupIdMap.put(opStepKey, oldStep.getGroupId());
        }
    }

    private void setStepGroupId(GWorkOrderOperationSteps opStep, Map<String, Long> opStepToGroupIdMap) {
        String opStepKey = opStep.getOperationCode() + opStep.getStepOrder() + opStep.getStepOrderSub();
        if(opStepToGroupIdMap.get(opStepKey) != null) {
            opStep.setGroupId(opStepToGroupIdMap.get(opStepKey));
        } else {
            ZNextId zNextIdGroupId = workOrderOperationStepsDAO.getNext("G_WORK_ORDER_OPERATION_STEPS", opStep.getBusinessUnit(), "GROUP_ID");
            opStep.setGroupId(zNextIdGroupId.getNextId());
        }
    }

    public SnSpecInstructions getCopiedSnSpecInstruction(SnSpecInstructions parentSpecInst, GWorkOrders workOrder, String planApprovalStatus, Date now, Map<Long, SnSpecInstructions> instructionRelList) {
        SnSpecInstructions instCopy = new SnSpecInstructions();
        ZNextId zNextIdStepSN = gRouteCodeDAO.getNext("SN_SPEC_INSTRUCTIONS", parentSpecInst.getBusinessUnit(), "SPEC_INST_SN");
        BeanUtils.copyProperties(parentSpecInst, instCopy);
        if (instructionRelList != null) {
            instructionRelList.put(zNextIdStepSN.getNextId(), parentSpecInst);
        }
        instCopy.setSpecInstSn(zNextIdStepSN.getNextId());
        instCopy.setSnSpecInstructionsPk(0);
        instCopy.setSpecInstRev(1);
        instCopy.setRecordChanged("F");
        instCopy.setWorkOrder(workOrder.getWorkOrder());
        instCopy.setChangeEventNum(workOrder.getChangeEventNum());
        instCopy.setPartNumber(workOrder.getPartNumber());
        instCopy.setPartRevision(workOrder.getPartRevision());
        instCopy.setPlanApprovalStatus(planApprovalStatus);
        instCopy.setWhoModified(userInfo.getLoginId());
        instCopy.setDateModified(now);
        return instCopy;
    }

    private List<GWorkOrders> processChildWorkOrdersToApproved(GWorkOrders parentWorkOrder) throws Throwable {
        List<GWorkOrders> updatedChildWorkOrders = new ArrayList<>();
        if ("APPROVED".equals(parentWorkOrder.getPlanApprovalStatus())) {
            Transaction tx = null;
            Session session = sessionFactory.openSession();
            Map<Long, SnSpecInstructions> instructionRelList = new HashMap<>();
            try {
                tx = session.beginTransaction();
                updatedChildWorkOrders = actualProcessChildWorkOrdersToApproved(session, parentWorkOrder, instructionRelList);
                tx.commit();
                session.close();
            } catch (Exception e) {
                e.printStackTrace();
                if (tx != null) {
                    tx.rollback();
                }
                session.close();
            }
            // Update Child WO's Spec Instruction's Data Segments
            for (Map.Entry<Long, SnSpecInstructions> entry : instructionRelList.entrySet()) {
                SnSpecInstructions newInst = snSpecInstDAO.getSpecificInstructionDetails(entry.getKey(), parentWorkOrder.getBusinessUnit(), null);
                if (newInst != null) {
                    updateSnInstructionsDataSegments(newInst, entry.getValue());
                }
            }
        }
        return updatedChildWorkOrders;
    }

    private List<GWorkOrders> actualProcessChildWorkOrdersToApproved(Session session, GWorkOrders workOrder, Map<Long, SnSpecInstructions> instructionRelList) {

        List<GWorkOrderOperationSteps> updatedParentOpSteps = workOrderDAO.getGWorkOrderOperationStepsAtChangeEventNum(session,
                workOrder.getWorkOrder(),
                workOrder.getBusinessUnit(),
                workOrder.getChangeEventNum());

        List<SnSpecInstructions> updatedParentSpecInst = snSpecInstDAO.getSnSpecInstructionForChangeEventByWorkOrder(session,
                workOrder.getWorkOrder(),
                workOrder.getBusinessUnit(),
                workOrder.getChangeEventNum()
        );

        List<GPlanAppr> parentApprRecods = manufacturingPlanDAO.getGPlanApprList(session,
                "WORK ORDER",
                workOrder.getWorkOrder(),
                workOrder.getPlanNumber(),
                workOrder.getPlanRevision(),
                String.valueOf(workOrder.getChangeEventNum()),
                workOrder.getBusinessUnit());

        List<GWorkOrders> childWOList = workOrderDAO.getChildWorkOrders(session,
                workOrder.getWorkOrder(),
                workOrder.getBusinessUnit());

        Date now = dateUtils.getCurrentDBDate();

        for (GWorkOrders childWO : childWOList) {

            // Update child Work Order
            childWO.setPlanApprovalStatus("APPROVED");
            childWO.setDateModifiedRouting(now);
            childWO.setChangeEventParentWorkOrder(null);
            childWO.setRouteRev(childWO.getRouteRev() + 1);
            childWO.setWorkOrderRevision(childWO.getWorkOrderRevision() + 1);
            childWO.setWhoModifiedRouting(workOrder.getWhoModifiedRouting());
            childWO.setHoldStepOrder(null);
            childWO.setHoldStepOrderSub(null);
            session.saveOrUpdate(childWO);

            // Update child Work Order Operation Steps
            List<GWorkOrderOperationSteps> currentChildOpsSteps = workOrderDAO.getOrderedGWorkOrderOperationSteps(session,
                    childWO.getWorkOrder(),
                    null,
                    null,
                    null,
                    childWO.getBusinessUnit(),
                    "");

            Map<String, GWorkOrderOperationSteps> currentChildOpsStepsMap = new HashMap<>();
            for (GWorkOrderOperationSteps gwOpStep : currentChildOpsSteps) {
                String key = String.valueOf(gwOpStep.getStepOrder()) + "#" + String.valueOf(gwOpStep.getStepOrderSub());
                currentChildOpsStepsMap.put(key, gwOpStep);
            }

            for (GWorkOrderOperationSteps parentOpStep : updatedParentOpSteps) {
                String key = String.valueOf(parentOpStep.getStepOrder()) + "#" + String.valueOf(parentOpStep.getStepOrderSub());
                GWorkOrderOperationSteps opStepExistsInChild = currentChildOpsStepsMap.get(key);
                GWorkOrderOperationSteps updatedChildOpStep = new GWorkOrderOperationSteps();
                copyProperties(parentOpStep, updatedChildOpStep);
                updatedChildOpStep.setWorkOrder(childWO.getWorkOrder());
                updatedChildOpStep.setBusinessUnit(childWO.getBusinessUnit());
                updatedChildOpStep.setRouteRev(childWO.getRouteRev());
                updatedChildOpStep.setChangeEventNum(childWO.getChangeEventNum());
                updatedChildOpStep.setWhoModifiedStep(userInfo.getLoginId());
                updatedChildOpStep.setDateModifiedStep(now);
                updatedChildOpStep.setPlanApprovalStatus("APPROVED");
                updatedChildOpStep.setFromHost("F");
                updatedChildOpStep.setGWorkOrderOperStepsPk(0);
                updatedChildOpStep.setStepSn(0);
                updatedChildOpStep.setGroupId(isNull(opStepExistsInChild) ? 0 : opStepExistsInChild.getGroupId());
                if (parentOpStep.getStepOrderMtsn() != 0) {
                    MemoRequestDTO memReq = new MemoRequestDTO("G", "A", parentOpStep.getStepOrderMtsn(), parentOpStep.getBusinessUnit());
                    MemoResponseDTO memRes = memoService.getMemoText(memReq, parentOpStep.getBusinessUnit());
                    long newMtsn = memoService.saveMemo("G", childWO.getBusinessUnit(), memRes.getText(), opStepExistsInChild == null ? 0 : opStepExistsInChild.getStepOrderMtsn());
                    updatedChildOpStep.setStepOrderMtsn(newMtsn);
                }
                ZNextId zNextIdStepSn = null;
                if (updatedChildOpStep.getStepSn() == 0) {
                    zNextIdStepSn = workOrderDAO.getNext("G_WORK_ORDER_OPERATION_STEPS", updatedChildOpStep.getBusinessUnit(), "STEP_SN");
                    updatedChildOpStep.setStepSn(zNextIdStepSn.getNextId());
                }
                ZNextId zNextIdGroupId = null;
                if (updatedChildOpStep.getGroupId() == 0) {
                    zNextIdGroupId = workOrderDAO.getNext("G_WORK_ORDER_OPERATION_STEPS", updatedChildOpStep.getBusinessUnit(), "GROUP_ID");
                    updatedChildOpStep.setGroupId(zNextIdGroupId.getNextId());
                }
                session.saveOrUpdate(updatedChildOpStep);
            }

            // Update child Work Order Specific Instructions
            for (SnSpecInstructions parentSpecInst : updatedParentSpecInst) {
                SnSpecInstructions copiedInst = getCopiedSnSpecInstruction(parentSpecInst, childWO, "APPROVED", now, instructionRelList);
                List<String> businessUnitList = new ArrayList<>();
                businessUnitList.add(copiedInst.getBusinessUnit());
                session.saveOrUpdate(copiedInst);
                copiedInst = gRouteCodeDAO.getSnSpecInstructionBySnAndRev(session, copiedInst.getSpecInstSn(), copiedInst.getSpecInstRev(), businessUnitList);
                SnSpecInstructionsExt ext = new SnSpecInstructionsExt();
                BeanUtils.copyProperties(copiedInst, ext);
                ext.setSnSpecInstructionsPk(copiedInst.getSnSpecInstructionsPk());
                session.saveOrUpdate(ext);
            }

            // Update child Approvals
            for (GPlanAppr gPlanAppr : parentApprRecods) {
                GPlanAppr childApprRec = new GPlanAppr();
                copyProperties(gPlanAppr, childApprRec);
                childApprRec.setItemValue(childWO.getWorkOrder());
                childApprRec.setgPlanApprPk(0);
                childApprRec.setRevision(String.valueOf(childWO.getChangeEventNum()));
                session.saveOrUpdate(childApprRec);
            }
        }
        return childWOList;
    }

    /**
     * The Instructions associated to the Operation code depend on the Operation Code
     *  a. Common Operation Code Plan Number = '0' Clone = 'F', then don't copy/clone
     *  b. Common Operation Code Plan Number = '0' Clone = 'T', then copy/clone if Specific Instructions exist
     *  c. Operation Code (not common) Plan Number = '0' copy/clone if Specific Instruction exist for the Operation Code, Plan Number = '0' ignoring Step and Sub-Step Order
     *  c. Operation Code (not common) Plan Number <> '0' copy/clone any associated instructions using the Operation Code, Plan Number, Plan Revision selected if only a single Instruction exists.
     *     If multiple Step Sub Step Combination exist, only copy the matching Step Sub Step Instruction record. If multiple and no matching Step Order Sub Step exist, then do not copy
     * @param operation
     * @param businessUnits
     * @param stepOrder
     * @param stepOrderSub
     * @return List of SnSpecInstructions
     */
    public List <SnSpecInstructions> getSpecificInstructionsByOperationForCopy(GOperation operation, List<String> businessUnits, Long stepOrder, Long stepOrderSub){
        List <SnSpecInstructions> instructions = new ArrayList<>();
        boolean ignoreCloningSpecInst = ignoreCloningSpecInstForThisOperation(operation);

        if(operation != null){
            if("T".equals(operation.getCommonOperation())){
                if(operation.getPlanNumber() == 0 && !ignoreCloningSpecInst){
                    instructions = manufacturingPlanDAO.getSpecificInstructionsWithNoWorkOrderForPlan(operation.getPlanNumber(), operation.getPlanRevision(), businessUnits, operation.getOperationCode(), null,false,null, null, false, true);
                }

            } else{
                if(operation.getPlanNumber() == 0){
                    instructions = manufacturingPlanDAO.getSpecificInstructionsWithNoWorkOrderForPlan(operation.getPlanNumber(), operation.getPlanRevision(), businessUnits, operation.getOperationCode(), null,false,null, null, true, true);
                } else {
                    instructions = manufacturingPlanDAO.getSpecificInstructionsWithNoWorkOrderForPlan(operation.getPlanNumber(), operation.getPlanRevision(), businessUnits, operation.getOperationCode(), null,false,null, null, false, true);

                    if(instructions != null && instructions.size() > 1){
                        instructions = instructions.stream().filter( instruction -> instruction.getStepOrder().equals(stepOrder) && instruction.getStepOrderSub().equals(stepOrderSub)).collect(Collectors.toList());
                    }
                }
            }
        }

        return instructions;
    }

    public GOperation getOperationOfSpecificInstruction(SnSpecInstructions specInstructions) {
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add(specInstructions.getBusinessUnit());
        GOperation response = operationCodeService.getPlanSpecificOperation(specInstructions.getOperationCode(),
                specInstructions.getPlanNumber(), specInstructions.getPlanRevision(), businessUnitList);
        return response;
    }

    private void populateStepAndSubStepOrderFieldsForApprovalData(ManufacturingPlanReportApprovalDTO planApproval) {
        List<GPlanAppr> approvalList = planApproval.getApprovalList();
        for (GPlanAppr planAppr : approvalList) {
            if (planAppr.getSpecInstSn() != null && planAppr.getSpecInstSn() > 0) {
                SnSpecInstructions specInstruction = snSpecInstDAO.getSpecificInstructionDetails(planAppr.getSpecInstSn(), planAppr.getBusinessUnit(), null);
                if (specInstruction != null) {
                    planAppr.setStepOrder(specInstruction.getStepOrder());
                    planAppr.setStepOrderSub(specInstruction.getStepOrderSub());
                }
            }
        }
    }

    private void populatePageHeaderInfo(ManufacturingPlanDTO manufacturingPlan, PageHeaderInfoMfgPlanReportDTO mfgPlanPageHeaderInfo) {
        mfgPlanPageHeaderInfo.setPlanNum(manufacturingPlan.getPlanNumber());
        mfgPlanPageHeaderInfo.setPlanRev(manufacturingPlan.getPlanRevision());
        mfgPlanPageHeaderInfo.setPartNum(manufacturingPlan.getPartNumber());
        mfgPlanPageHeaderInfo.setPartRev(manufacturingPlan.getPartRevision());
        mfgPlanPageHeaderInfo.setMrpRouteRev(manufacturingPlan.getMrpRouteRev());
        mfgPlanPageHeaderInfo.setAlternate(manufacturingPlan.getAlternate() != null ? manufacturingPlan.getAlternate() : "");
        mfgPlanPageHeaderInfo.setRouteCode(manufacturingPlan.getRouteCode());
        mfgPlanPageHeaderInfo.setRouteNumber(manufacturingPlan.getRouteNumber());
    }

    private String getMfgPageHeaderInfoString(PageHeaderInfoMfgPlanReportDTO mfgPlanPageHeaderInfo) {
        String spaceAfterAttribute = "    ";
        return  "Plan: " + mfgPlanPageHeaderInfo.getPlanNum() + spaceAfterAttribute +
                "Rev: " + mfgPlanPageHeaderInfo.getPlanRev() + spaceAfterAttribute +
                "PN: " + mfgPlanPageHeaderInfo.getPartNum() + spaceAfterAttribute +
                "Rev: " + mfgPlanPageHeaderInfo.getPartRev() + spaceAfterAttribute +
                "Routing Rev: " + mfgPlanPageHeaderInfo.getMrpRouteRev() + spaceAfterAttribute +
                "Alternate: " + mfgPlanPageHeaderInfo.getAlternate() + spaceAfterAttribute +
                "Route Code: " + mfgPlanPageHeaderInfo.getRouteCode() + spaceAfterAttribute +
                "Route Number: " + mfgPlanPageHeaderInfo.getRouteNumber();
    }

    private JRBeanCollectionDataSource fillSummaryPlanApprovalForMfgPlanReport(ManufacturingPlanReportApprovalDTO planApproval, boolean printSummaryPlanApprovals) {
        JRBeanCollectionDataSource summaryPlanApprovalsDataSource = null;
        ManufacturingPlanReportApprovalDTO summaryPlanApprovalsDto = new ManufacturingPlanReportApprovalDTO();
        summaryPlanApprovalsDto.setCompletedBy(planApproval.getCompletedBy());
        summaryPlanApprovalsDto.setDateCompleted(planApproval.getDateCompleted());
        List <GPlanAppr> selectedApprovalsForSummary = new ArrayList<>();

        if (printSummaryPlanApprovals && !planApproval.getApprovalList().isEmpty()) {
            List<GPlanAppr> transactedPlanApprovalList = planApproval.getApprovalList().stream()
                    .filter(item -> item.getTransactionCompleted() != null)
                    .collect(Collectors.toList());

            sortApprovalForSummary(transactedPlanApprovalList);
            String checkedApprovalBy = "";
            for (GPlanAppr planAppr : transactedPlanApprovalList) {
                String currentApprovalBy = planAppr.getApprovedBy();
                if (!currentApprovalBy.equals(checkedApprovalBy)) {
                    selectedApprovalsForSummary.add(planAppr);
                    checkedApprovalBy = planAppr.getApprovedBy();
                }
            }
            if (!selectedApprovalsForSummary.isEmpty()) {
                manufacturingPlanDAO.sortPlanApprovalList(selectedApprovalsForSummary);
                summaryPlanApprovalsDto.setApprovalList(selectedApprovalsForSummary);
                summaryPlanApprovalsDataSource = reportService.convertSingleObjectToJRBeanCollection(summaryPlanApprovalsDto);
            } else {
                summaryPlanApprovalsDataSource = null;
            }
        }
        return summaryPlanApprovalsDataSource;
    }

    public void sortApprovalForSummary(List <GPlanAppr> planApprListToSort) {
        planApprListToSort.sort((GPlanAppr a, GPlanAppr b) -> {
            int returnVal = 0;
            if (a.getApprovedBy().equals(b.getApprovedBy())) {
                if (a.getTransactionCompleted().equals(b.getTransactionCompleted())) {
                    returnVal = (int) (b.getgPlanApprPk() - a.getgPlanApprPk());
                } else {
                    returnVal = (int) b.getTransactionCompleted().compareTo(a.getTransactionCompleted());
                }
            } else {
                returnVal = (int) a.getApprovedBy().compareTo(b.getApprovedBy());
            }
            return returnVal;
        });
    }

     private void updateDataSegmentsForPlanZeroInstructions(Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts, String businessUnit) throws Throwable {
        for (Map.Entry<Long, List<ElementSpecificDataDTO>> entry : dataSegmentsOfPlanZeroInsts.entrySet()) {
            SnSpecInstructions inst = snSpecInstDAO.getSpecificInstructionDetails(entry.getKey(), businessUnit, null);
            EnableCustomDataCaptureRequestDTO dataCapture = new EnableCustomDataCaptureRequestDTO(inst.getSnSpecInstructionsPk(), inst.getSpecInstRev(), "SNS", "specificInstructions", true, inst.getWhoModified(), inst.getBusinessUnit());
            dataCapture.setElementSpecData(entry.getValue());
            customDataCaptureService.updateRecordsToElementsRelation(dataCapture);
        }
    }

    private boolean canClonePlanZeroSpecificInstAssociatedWithOpCode(GOperation operation) {
        return !isNull(operation) && "A".equals(operation.getRStatus()) && ((!"T".equals(operation.getCommonOperation()) && operation.getPlanNumber() == 0) || ("T".equals(operation.getCommonOperation()) && "T".equals(operation.getCloneAssociatedSpecInst())));
    }

    private boolean ignoreInstructionWithPlanZeroForCopy(SnSpecInstructions instruction, SnSetupDTO snSetup) {
        return  !isNullorEmpty(instruction.getRouteCode()) ||
                (!isNull(instruction.getWorkOrder()) && !snSetup.getSubstWorkOrder().equals(instruction.getWorkOrder())) ||
                (!isNull(instruction.getPartRevision()) && !snSetup.getSubstPartRev().equals(instruction.getPartRevision()));

    }

    private boolean allowInstructionWithPlanZeroForCopy(SnSpecInstructions instructions, String partNumber, Long stepOrder, Long stepOrderSub, SnSetupDTO snSetup) {
        if (!isNullorEmpty(instructions.getPartNumber()) && !snSetup.getSubstPartNumber().equals(instructions.getPartNumber()) && !isNull(instructions.getStepOrder()) && !isNull(instructions.getStepOrderSub())) {
            return instructions.getPartNumber().equals(partNumber) && instructions.getStepOrder() == stepOrder && instructions.getStepOrderSub() == stepOrderSub;
        }
        else if (!isNull(instructions.getStepOrder()) && !isNull(instructions.getStepOrderSub())) {
            return instructions.getStepOrder() == stepOrder && instructions.getStepOrderSub() == stepOrderSub;
        }
        else if (!isNull(instructions.getStepOrder())) {
            return instructions.getStepOrder() == stepOrder;
        }
        else {
            return true;
        }
    }

    private String getHtmlToRemove(Long id) {
        return "<span id=\"" + id + "\" class=\"customElement\" contenteditable=\"false\" ng-model=\"input\"></span>";
    }

    private void copyInstructionAttachmentsSns(SnSpecInstructions instruction, List<Long> attachmentSns, List<Long> attachmentSnsViewableOnly) throws SQLException {
        if (instruction.getAttachmentGrp() > 0) {
            AttachmentRequestDTO attachmentRequestDTO = new AttachmentRequestDTO("SN", "A", instruction.getAttachmentGrp(), instruction.getBusinessUnit());
            List<AttachmentResponseDTO> attachmentResponseDTOList = attachmentsDAO.getAttachmentList(attachmentRequestDTO);
            for (AttachmentResponseDTO attach : attachmentResponseDTOList) {
                attachmentSns.add(attach.getAtSn());
            }
        }
        if (instruction.getAttachmentGrpViewable() > 0) {
            AttachmentRequestDTO attachmentRequestDTO = new AttachmentRequestDTO("SN", "A", instruction.getAttachmentGrpViewable(), instruction.getBusinessUnit());
            List<AttachmentResponseDTO> attachmentResponseDTOList = attachmentsDAO.getAttachmentList(attachmentRequestDTO);
            for (AttachmentResponseDTO attach : attachmentResponseDTOList) {
                attachmentSnsViewableOnly.add(attach.getAtSn());
            }
        }
    }

    private Long updateAttachmentGrpsOfInstruction(List<Long> snList, String businessUnit) {
        if (snList.size() > 0) {
            List<SnGrpToAttach> saveList = new ArrayList<>();
            Long attachmentGrp = attachmentsDAO.getNextAttachmentGrp("SN_GRP_TO_ATTACH", businessUnit);
            for (Long sn : snList) {
                saveList.add(new SnGrpToAttach(0, attachmentGrp, sn, 0, "A", businessUnit));
            }
            manufacturingPlanDAO.saveOrUpdateObjects(saveList);
            return attachmentGrp;
        } else {
            return 0L;
        }
    }

    public void cloneSpecicInstForOpStepWithPlanZero(GRouteOperationSteps step,
                                                     GManufacturingPlan toPlan,
                                                     GOperation origOperation,
                                                     List<SnSpecInstructions> instructionsList,
                                                     Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts,
                                                     List<String> businessUnitList,
                                                     String routeCode,
                                                     Long routeNumber,
                                                     long stepOrder,
                                                     long stepOrderSub) throws SQLException, IOException {


        String memoTextConcatenated = "";
        List<Long> attachmentSns  = new ArrayList<>();
        List<Long> attachmentSnsViewableOnly  = new ArrayList<>();
        Set<Long> dataSegmentAlreadyAdded = new HashSet<>();
        List<ElementSpecificDataDTO> dataSegments = new ArrayList<>();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(userInfo.getBusinessUnit());

        List<SnSpecInstructions> instructionsToBeCopied = manufacturingPlanDAO.getSpecificInstructionsForMfgPlan(
                step.getOperationCode(),
                null,
                null,
                0,
                0,
                null,
                null,
                null,
                null,
                businessUnitList,
                snSetup.getSubstWorkOrder()); // to make thing consistent, though not needed as the filtering is happening below

        for (SnSpecInstructions instruction : instructionsToBeCopied) {
            if (ignoreInstructionWithPlanZeroForCopy(instruction, snSetup) || !allowInstructionWithPlanZeroForCopy(instruction, toPlan.getPartNumber(), step.getStepOrder(), step.getStepOrderSub(), snSetup)) {
                continue;
            }

            copyInstructionAttachmentsSns(instruction, attachmentSns, attachmentSnsViewableOnly);

            MemoRequestDTO memoRequestDTO = new MemoRequestDTO("SN", instruction.getRStatus(), instruction.getSpecInstMtsn(), instruction.getBusinessUnit());
            MemoResponseDTO memoResponseDTO = memoService.getMemoText(memoRequestDTO, instruction.getBusinessUnit());
            String currentInstMemoText = memoResponseDTO.getMemoHtml();

            CustomElementGetResponseDTO allElements = customDataCaptureService.getElementsByCustomRecord(new CustomElementGetRequestDTO(
                    instruction.getSnSpecInstructionsPk(),
                    instruction.getSpecInstRev(),
                    instruction.getBusinessUnit(),
                    "SNS",
                    "specificInstructions"));

            for (CustomElementDTO element : allElements.getElements()) {
                if (dataSegmentAlreadyAdded.contains(element.getElementId())) {
                    String htmlToRemove = getHtmlToRemove(element.getElementId());
                    currentInstMemoText = currentInstMemoText.replace(htmlToRemove, "");
                } else {
                    ElementSpecificDataDTO spec = new ElementSpecificDataDTO();
                    spec.setElementId(element.getElementId());
                    spec.setIsRequired(element.getIsRequired());
                    if ("recordAsset".equals(element.getElementType())) {
                        List<GUiAssetSpecData> assetSpecData = customElementDao.getGUiAssetSpecDataByCustomRecPkAndElementId(
                                allElements.getCustomRecordDetail().getGUiCustomRecordsPk(),
                                element.getElementId(),
                                "specificInstructions");
                        spec.setRecordAssetGroupsGrid(assetSpecData);
                    }
                    dataSegments.add(spec);
                    dataSegmentAlreadyAdded.add(element.getElementId());
                }
            }

            if (!isNullorEmpty(currentInstMemoText)) {
                if (memoTextConcatenated.length() > 0) {
                    memoTextConcatenated += "<p style=\"margin-bottom:11px;\"><span style=\"font-family:Calibri,sans-serif;color:#000000;font-size:11pt;\">*************************************************</span></p>";
                }
                memoTextConcatenated += currentInstMemoText;
            }
        }

        if (!isNullorEmpty(memoTextConcatenated)) {
            SnSpecInstructions concatenatedInstruction = new SnSpecInstructions();
            ZNextId zNextIdStepSN = gRouteCodeDAO.getNext("SN_SPEC_INSTRUCTIONS", toPlan.getBusinessUnit(), "SPEC_INST_SN");
            concatenatedInstruction.setOperationCode(step.getOperationCode());
            concatenatedInstruction.setSpecInstSn(zNextIdStepSN.getNextId());
            concatenatedInstruction.setSpecInstRev(1);
            concatenatedInstruction.setPlanNumber(toPlan.getPlanNumber());
            concatenatedInstruction.setPlanRevision(toPlan.getPlanRevision());
            concatenatedInstruction.setPlanApprovalStatus("NEW");
            concatenatedInstruction.setRecordChanged("F");
            concatenatedInstruction.setWhoModified(userInfo.getLoginId());
            concatenatedInstruction.setDateModified(dateUtils.getCurrentDBDate());
            concatenatedInstruction.setWorkOrder(snSetup.getSubstWorkOrder());
            concatenatedInstruction.setPartNumber(isNullorEmpty(toPlan.getPartNumber()) ? snSetup.getSubstPartNumber() : toPlan.getPartNumber());
            concatenatedInstruction.setPartRevision(isNullorEmpty(toPlan.getPartRevision()) ? snSetup.getSubstPartRev() : toPlan.getPartRevision());
            concatenatedInstruction.setMrpRouteRev(toPlan.getMrpRouteRev());
            concatenatedInstruction.setAlternate(toPlan.getAlternate());
            concatenatedInstruction.setStepOrder(step.getStepOrder());
            concatenatedInstruction.setStepOrderSub(step.getStepOrderSub());
            concatenatedInstruction.setRouteCode(routeCode);
            concatenatedInstruction.setRouteNumber(routeNumber);
            concatenatedInstruction.setRStatus("A");
            concatenatedInstruction.setBusinessUnit(toPlan.getBusinessUnit());
            concatenatedInstruction.setSpecInstMtsn(memoService.saveMemoHtml("SN", toPlan.getBusinessUnit(), memoTextConcatenated, null));
            concatenatedInstruction.setAttachmentGrp(updateAttachmentGrpsOfInstruction(attachmentSns, toPlan.getBusinessUnit()));
            concatenatedInstruction.setAttachmentGrpViewable(updateAttachmentGrpsOfInstruction(attachmentSnsViewableOnly, toPlan.getBusinessUnit()));
            instructionsList.add(concatenatedInstruction);
            if (dataSegments.size() > 0) {
                dataSegmentsOfPlanZeroInsts.put(concatenatedInstruction.getSpecInstSn(), dataSegments);
            }
        }
    }
}
