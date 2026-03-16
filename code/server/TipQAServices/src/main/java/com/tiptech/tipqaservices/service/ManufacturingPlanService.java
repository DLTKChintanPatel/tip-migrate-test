// LINT_TAG A67DB3623134C1547F34D17B4E3694A050F8E585E42F3490AB19F888AFB75AE
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.ChangeManagementDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.GPlanningApprovalTypeDAO;
import com.tiptech.tipqadatamodel.dao.GPlanningTypeDAO;
import com.tiptech.tipqadatamodel.dao.GRouteCodeDAO;
import com.tiptech.tipqadatamodel.dao.GRouteOperationStepsDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.GdProgramToLoginDAO;
import com.tiptech.tipqadatamodel.dao.GdProjectToLoginDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.dao.RecordLockingDAO;
import com.tiptech.tipqadatamodel.dao.ShopFloorDAO;
import com.tiptech.tipqadatamodel.dao.SnSetupDAO;
import com.tiptech.tipqadatamodel.dao.SnSpecInstDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.dao.WorkOrderOperationStepsDAO;
import com.tiptech.tipqadatamodel.domain.AcIdSecgrpRel;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GLockFile;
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
import com.tiptech.tipqadatamodel.domain.GPlanningApprovalType;
import com.tiptech.tipqadatamodel.domain.GPlanningType;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.GSecToApprGrp;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GUiAssetSpecData;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersAudit;
import com.tiptech.tipqadatamodel.domain.GdProgramToLogin;
import com.tiptech.tipqadatamodel.domain.GdProjectToLogin;
import com.tiptech.tipqadatamodel.domain.OperationStepForFilter;
import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructionsExt;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentTypeReportDTO;
import com.tiptech.tipqadatamodel.dto.ElementSpecificDataDTO;
import com.tiptech.tipqadatamodel.dto.GRouteOperationStepsDetailsDTO;
import com.tiptech.tipqadatamodel.dto.GetContractRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.dto.MfgPlanforDashboardRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationDTO;
import com.tiptech.tipqadatamodel.dto.PageHeaderInfoMfgPlanReportDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEWorkOrderDTO;
import com.tiptech.tipqadatamodel.dto.SerialOperationStepRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import com.tiptech.tipqadatamodel.dto.SpecificInstructionEditorDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepResultDTO;
import com.tiptech.tipqadatamodel.dto.WoOpStepResultTextDTO;
import com.tiptech.tipqadatamodel.dto.WorkInstChangeEventResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderOperationStepModifiedResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResult;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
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
import com.tiptech.tipqaservices.dto.LoadLayoutRequestDTO;
import com.tiptech.tipqaservices.dto.LoadLayoutResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanAuditTrailRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanAuditTrailResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanListRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanListResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanQueryListResponseDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanReportApprovalDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanReportRouteDataDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.MfgOperationCodeForReportDTO;
import com.tiptech.tipqaservices.dto.MfgOperationSkillDefectForReportDTO;
import com.tiptech.tipqaservices.dto.MfgPlanApplyRoutingStepsRequestDTO;
import com.tiptech.tipqaservices.dto.RecordLockStatusDTO;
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
import com.tiptech.tipqaservices.dto.TimeLapseOperationDataForAllBatchesResponseDTO;
import com.tiptech.tipqaservices.dto.TimeLapseOperationDataRequestDTO;
import com.tiptech.tipqaservices.dto.TimeLapseOperationDataResponseDTO;
import com.tiptech.tipqaservices.dto.UpdateReadyForApprovalStatusRequestDTO;
import com.tiptech.tipqaservices.dto.UpdateReadyForApprovalStatusResponseDTO;
import com.tiptech.tipqaservices.dto.helper.AttachmentManager;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import com.tiptech.tipqaservices.util.TimeZoneConvertService;
import jakarta.transaction.Transactional;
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

import javax.imageio.ImageIO;
import jakarta.servlet.ServletContext;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.stream.Stream;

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
    private SpecInstructionService specInstructionService;

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private TimeZoneConvertService timeZoneConvertService;

    @Autowired
    private GPlanningApprovalTypeDAO gPlanningApprovalTypeDAO;

    @Autowired
    private ChangeManagementDAO changeManagementDAO;
    
    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private UiLayoutService uiLayoutService;

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private DMDocumentDAO dmDocumentDAO;

    @Autowired
    private RecordLockingDAO recordLockingDAO;

    @Autowired
    private DashboardService dashboardService;

    @Autowired
    private InterfaceDAO interfaceDAO;

    public GdProgramToLoginListResponseDTO getGdProgramToLoginList(GdProgramToLoginListRequestDTO request) {
        GdProgramToLoginListResponseDTO response = new GdProgramToLoginListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setGdProgrmaToLoginList(gdProgramToLoginDAO.getGdProgramToLoginList(request.getProgramCode(), businessUnits));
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
                    Date currentDate = dateUtils.getCurrentUTCDate();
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
        List<String> businessUnitList;
        if(request.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setGPlanningTypeList(gPlanningTypeDAO.getGPlanningTypeList(request.getPlanningType(), request.getPlanningDesc(), request.getrStatus(), businessUnitList));
        return response;
    }
    
    public GPlanningTypeResponseDTO saveOrUpdateGPlanningType(GPlanningTypeUpdateRequestDTO request) throws Exception{
        GPlanningTypeResponseDTO response = new GPlanningTypeResponseDTO();

        if (request.isIsNew() || request.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GPlanningType.class,
                    "planningType",
                    request.getGPlanningType().getPlanningType(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        List<GPlanningType> gPlanningTypes = new ArrayList();
        if(request.getGPlanningType().getRStatus().equals("A") && request.getGPlanningType().getIsDefault().equals("T")) {
            GPlanningType defaultPlanningType = gPlanningTypeDAO.getDefaultGPlanningType();
            if(defaultPlanningType != null && defaultPlanningType.getgPlanningTypePk() != request.getGPlanningType().getgPlanningTypePk()){
                defaultPlanningType.setIsDefault("F");
                defaultPlanningType.setWhoModified(userInfo.getLoginId());
                defaultPlanningType.setDateModified(dateUtils.getCurrentUTCDate());
                gPlanningTypes.add(defaultPlanningType);
            }
        }
        request.getGPlanningType().setWhoModified(userInfo.getLoginId());
        request.getGPlanningType().setDateModified(dateUtils.getCurrentUTCDate());
        gPlanningTypes.add(request.getGPlanningType());
        gPlanningTypeDAO.saveOrUpdateObjects(gPlanningTypes);
        response.setGPlanningType(gPlanningTypeDAO.getGPlanningType(request.getGPlanningType().getPlanningType(), request.getBusinessUnit()));
        return response;
    }
    
    public GetContractListRequestDTO getContractList(GetContractRequestDTO request){
        GetContractListRequestDTO response = new GetContractListRequestDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setContractList(projectDAO.getContractList(request.getProject(), request.getContract(), request.getPriorityRating(), request.getRStatus(), businessUnits, request.getLoginId()));
        return response;
    } 
    
    public GdProjectToLoginListResponseDTO getGdProjectToLoginList(GdProjectToLoginListRequestDTO request){
        GdProjectToLoginListResponseDTO response = new GdProjectToLoginListResponseDTO();
        List<String> businessUnits;
        if(request.getQueryLbu()){
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setGdProjectToLoginList(gdProjectToLoginDAO.getGdProjectToLoginList(request.getProject(), businessUnits));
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
                    Date currentDate = dateUtils.getCurrentUTCDate();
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
            List<GRouteOperationSteps> opSteps = gRouteCodeDAO.getRouteOperationDetail(routeCode.getRouteCode(), routeCode.getAuditTrailRevision(), routeCode.getRoutingSequenceId(), businessUnitList, routeCode.getRouteNumber(),
                    routeCode.getPlanNumber(), routeCode.getPlanRevision(), routeCode.getRoutingRevision(), routeCode.getAlternate());
            if (opSteps != null && opSteps.size() > 0) {
                for (GRouteOperationSteps opstep : opSteps) {
                    if (!isNullorEmpty(opstep.getOperationCode())) {
                        GOperation operationCode = operationDAO.getOperationByHist(opstep.getGOperationHistPk());
                        if (!isNull(operationCode)) {
                            opstep.setCommonOperation(operationCode.getCommonOperation());
                            opstep.setCloneAssociatedSpecInst(operationCode.getCloneAssociatedSpecInst());
                            opstep.setOperationDesc(operationCode.getOperationDesc());
                            opstep.setPreventIfPriorIncomplete(operationCode.getPreventIfPriorIncomplete());
                        }
                    }
                    if (isNull(opstep.getOperationHours())) {
                        opstep.setOperationHours(BigDecimal.ZERO);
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
        List<String> businessUnitListWithoutChildParent = new ArrayList<>();
        businessUnitListWithoutChildParent.add(req.getBusinessUnit());
        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(req.getPlanNumber(), req.getPlanRevision(), businessUnitListWithoutChildParent, null);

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
        Map<Long, Long> prevSpecInstPkToUpdatedSpecInstSn = new HashMap<>();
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
                boolean shouldClonePlanZeroSpecificInst = cloneSpecInstForCurrentOpStep(step, plan, origOperation, instructionList, newInstructionSnToOldInstructionMap, businessUnitList, req.getRouteCode().getRouteCode(), req.getRouteCode().getRouteNumber(), 0, 0);

                if (shouldClonePlanZeroSpecificInst && canClonePlanZeroSpecificInstAssociatedWithOpCode(origOperation)) {
                    specInstructionService.cloneSpecicInstForOpStepWithPlanZero(
                            step.getOperationCode(),
                            step.getStepOrder(),
                            step.getStepOrderSub(),
                            plan.getPartNumber(),
                            plan.getPartRevision(),
                            plan.getPlanNumber(),
                            plan.getPlanRevision(),
                            plan.getRoutingRevision(),  // TFS-2506384: Changed from getMrpRouteRev()
                            plan.getAlternate(),
                            plan.getBusinessUnit(),
                            //origOperation,
                            instructionList,
                            dataSegmentsOfPlanZeroInsts,
                            businessUnitList,
                            req.getRouteCode().getRouteCode(),
                            req.getRouteCode().getRouteNumber(),
                            prevSpecInstPkToUpdatedSpecInstSn
//                            ,
//                            step.getStepOrder(),
//                            step.getStepOrderSub()
                    );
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
                        true, saveObjectList, customRecords, req.getForceCloneOperationList().contains(step.getOperationCode()), userInfo.getBusinessUnit());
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
        
        response.setRouteCode(gRouteCodeDAO.getRouteCodeDetail(routeNew.getRouteCode(), routeNew.getAuditTrailRevision(), routeNew.getRoutingSequenceId(), businessUnitList, "A",
                routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getRoutingRevision(), routeNew.getAlternate()));
        List<GRouteOperationSteps> operationSteps = gRouteCodeDAO.getRouteOperationDetail(routeNew.getRouteCode(), routeNew.getAuditTrailRevision(), routeNew.getRoutingSequenceId(), businessUnitList, routeNew.getRouteNumber(),
                routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getRoutingRevision(), routeNew.getAlternate());
        routingCodeService.sortOperationStepsBasedOnStepOrderAndStepOrderSub(operationSteps);
        response.setOperationSteps(operationSteps);

        for (Map.Entry<Long, SnSpecInstructions> entry : newInstructionSnToOldInstructionMap.entrySet()) {
            SnSpecInstructions newInst = snSpecInstDAO.getSpecificInstructionDetails(entry.getKey(), req.getBusinessUnit(), null);
            if(newInst != null){
                updateSnInstructionsDataSegments(newInst, entry.getValue());
            }
        }
        updateDataSegmentsForPlanZeroInstructions(dataSegmentsOfPlanZeroInsts, req.getBusinessUnit());

        if(!prevSpecInstPkToUpdatedSpecInstSn.isEmpty()) {
            //Copy operation time lapse data to have update specInstPk in their modulePk field
            prepareOperationTimeLapseDataAndCopyToNewSpecInst(prevSpecInstPkToUpdatedSpecInstSn, instructionList);
        }
        return response;
    }

    public void prepareOperationTimeLapseDataAndCopyToNewSpecInst(Map<Long, Long> prevSpecInstPkToUpdatedSpecInstSn, List<SnSpecInstructions> instructionList) {
        List<Long> previousSpecInstPks = new ArrayList<>();
        for(Map.Entry mapElement : prevSpecInstPkToUpdatedSpecInstSn.entrySet()) {
            previousSpecInstPks.add((Long) mapElement.getKey());
            Long instructionPk = instructionList.stream().filter(record -> record.getSpecInstSn() == ((Long) mapElement.getValue()).longValue())
                    .findFirst().orElse(new SnSpecInstructions())
                    .getSnSpecInstructionsPk();
            prevSpecInstPkToUpdatedSpecInstSn.put((Long) mapElement.getKey(), instructionPk);
        }
        customDataCaptureService.copyOperationTimeLapseDataFromPreviousRecToUpdatedRec(prevSpecInstPkToUpdatedSpecInstSn, previousSpecInstPks);
    }

    public GManufacturingPlan findDuplicatePlanMatchingHeaders(GManufacturingPlan plan) {
        GManufacturingPlan duplicatePlan = null;
        List<GManufacturingPlan> matchedPlans = manufacturingPlanDAO.getAllPlanMatchingHeader(
                plan.getPartNumber(),
                plan.getPartRevision(),
                plan.getAlternate(),
                plan.getRoutingRevision(),  // TFS-2506384: Changed from getMrpRouteRev()
                businessUnitService.getBusinessUnitList(plan.getBusinessUnit()),
                plan.getPlanNumber(),
                plan.getRouteNumber()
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

        GRouteCode routeCode;
        if(req.isUseHistory()) {
            routeCode = gRouteCodeDAO.getRouteCodeDetail(req.getRouteCode().getRouteCode(),
                    req.getRouteCode().getAuditTrailRevision(), req.getRouteCode().getRoutingSequenceId(),
                    businessUnitList, "I", req.getRouteCode().getRouteNumber(), req.getRouteCode().getRoutingRevision(),
                    req.getRouteCode().getAlternate());
            routeCode.setRStatus("A");
        } else {
            routeCode = gRouteCodeDAO.getRouteCode(
                    req.getRouteCode().getRouteCode(),
                    businessUnitList, req.getRouteCode().getRoutingSequenceId(),
                    req.getRouteCode().getRouteNumber(),
                    req.getRouteCode().getPlanNumber(),
                    req.getRouteCode().getPlanRevision(),
                    req.getRouteCode().getRoutingRevision(),
                    req.getRouteCode().getAlternate());
        }

        logger.error("TEMP : Route Code Record retrieved from DB is : "+routeCode);

        boolean cloneRouteCode = true;

        long planNumber = ((req.getPlanNumber() != null) ? req.getPlanNumber() : 0L);
        long planRevision = ((req.getPlanRevision() != null) ? req.getPlanRevision() : 0L);

        
        List<String> businessUnitListWithoutChildParent = new ArrayList<>();
        businessUnitListWithoutChildParent.add(req.getBusinessUnit());
        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(planNumber, planRevision, businessUnitListWithoutChildParent, null);
        logger.error("TEMP : Mfg Plan retrieved from DB is : "+plan);
        if(req.isOverwritePlanAlternate()) {
            plan.setAlternate(routeCode.getAlternate());
        }
        if (plan != null && routeCode != null) {

            // TFS-2506384: Always update Routing Revision to match the route code being added
            if(!isNullorEmpty(routeCode.getRoutingRevision())) {
                plan.setRoutingRevision(routeCode.getRoutingRevision());

                // TFS-2506384: For DELTEK interface, Part Revision must match Routing Revision (per requirement JMW-0009.04)
                if (hasDeltekInterfaceProfile(plan.getBusinessUnit())) {
                    logger.info("DELTEK interface detected for business unit " + plan.getBusinessUnit() +
                        " - updating Part Revision to match Routing Revision: " + routeCode.getRoutingRevision());
                    plan.setPartRevision(routeCode.getRoutingRevision());
                }
            }
            plan.setRouteNumber(routeCode.getRouteNumber());
        }

        GManufacturingPlan duplicateManufacturingPlan = findDuplicatePlanMatchingHeaders(plan);
        if(duplicateManufacturingPlan != null) { // means found
            response.setMessage("DUPLICATE_PLAN_EXISTS_WITH_PART_NUMBER_PART_REVISION_ALTERNATE_MRP_REVISION_AND_ROUTE_NUMBER");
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
        Map<Long, Long> prevSpecInstPkToUpdatedSpecInstSn = new HashMap<>();
        List<GRouteOperationSteps> steps = gRouteCodeDAO.getRouteOperationDetail(
                req.getRouteCode().getRouteCode(),
                req.getRouteCode().getAuditTrailRevision(),
                req.getRouteCode().getRoutingSequenceId(),
                businessUnitList,
                req.getRouteCode().getRouteNumber(),
                req.getRouteCode().getPlanNumber(),
                req.getRouteCode().getPlanRevision(),
                req.getRouteCode().getRoutingRevision(),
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
            boolean shouldClonePlanZeroSpecificInst = cloneSpecInstForCurrentOpStep(step, plan, origOperation, instructionList, instuctionRelList, businessUnitList, routeCode.getRouteCode(), routeCode.getRouteNumber(), 0, 0);

            if (shouldClonePlanZeroSpecificInst && canClonePlanZeroSpecificInstAssociatedWithOpCode(origOperation)) {
                specInstructionService.cloneSpecicInstForOpStepWithPlanZero(
                        step.getOperationCode(),
                        step.getStepOrder(),
                        step.getStepOrderSub(),
                        plan.getPartNumber(),
                        plan.getPartRevision(),
                        plan.getPlanNumber(),
                        plan.getPlanRevision(),
                        plan.getRoutingRevision(),  // TFS-2506384: Changed from getMrpRouteRev()
                        plan.getAlternate(),
                        plan.getBusinessUnit(),
                        instructionList,
                        dataSegmentsOfPlanZeroInsts,
                        businessUnitList,
                        routeCode.getRouteCode(),
                        routeCode.getRouteNumber(),
                        prevSpecInstPkToUpdatedSpecInstSn
                );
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

            if (!continueCloneOperation) {
                continue;
            }

            List<GUiCustomRecords> customRecords = new ArrayList<>();

            GOperation gOperationByPlanCheck = operationDAO.getOperation(step.getOperationCode(), req.getPlanNumber(), req.getPlanRevision(), businessUnitList);
            logger.error("TEMP : gOperationByPlanCheck retrieved from DB is : "+gOperationByPlanCheck);

            boolean shouldSaveOrUpdateOperation = gOperationByPlanCheck == null || "I".equals(gOperationByPlanCheck.getRStatus());
            GOperation gOp = new GOperation();
            if (shouldSaveOrUpdateOperation) {
                gOp = operationDAO.cloneOperationCodeForPlan(step, businessUnitList,
                        planNumber, planRevision, userInfo.getLoginId(),
                        true, saveObjectList, customRecords, userInfo.getBusinessUnit());
                logger.error("TEMP : cloneOperationCodeForPlan retrieved from DB is : "+gOp);
            } else {
                gOp = gOperationByPlanCheck;
            }

            if(gOp != null) {
                oldOperationList.add(gOp);
                step.setOperationCode(gOp.getOperationCode());
                step.setOpcodeRevision(gOp.getRevision());
                step.setGOperationHistPk(gOp.getGOperationHistPk());
                step.setBusinessUnit(gOp.getBusinessUnit());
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
        routeCode.setBusinessUnit(userInfo.getBusinessUnit());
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
        response.setRouteCode(gRouteCodeDAO.getRouteCodeDetail(routeNew.getRouteCode(), routeNew.getAuditTrailRevision(), routeNew.getRoutingSequenceId(), businessUnitList, "A",
                routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeCode.getRoutingRevision(), routeCode.getAlternate()));
        logger.error("TEMP : response routeCode : "+response.getRouteCode());
        response.setOperationSteps(gRouteCodeDAO.getRouteOperationDetail(routeNew.getRouteCode(), routeNew.getAuditTrailRevision(), routeNew.getRoutingSequenceId(), businessUnitList, routeNew.getRouteNumber(),
                routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getRoutingRevision(), routeNew.getAlternate()));
        logger.error("TEMP : response OperationSteps : "+response.getOperationSteps());
        operationDAO.saveOrUpdate(updateChangeEventForRouting(routeNew, routeNew.getPlanNumber(), routeNew.getPlanRevision(), businessUnitList));
        logger.error("TEMP : After saving/updates to Route");
        GManufacturingPlan gManufacturingPlan = manufacturingPlanDAO.getManufacturingPlan(req.getPlanNumber(), req.getPlanRevision(), businessUnitListWithoutChildParent, null);
        gManufacturingPlan.setAuditRevision(gManufacturingPlan.getAuditRevision() + 1);
        gManufacturingPlan.setWhoModified(userInfo.getLoginId());
        gManufacturingPlan.setDateModified(dateUtils.getCurrentUTCDate());
        if (gManufacturingPlan.getApprovalMtsn() == null) {
            gManufacturingPlan.setApprovalMtsn(0L);
        }
        if (gManufacturingPlan.getAttachGrpAppr() == null) {
            gManufacturingPlan.setAttachGrpAppr(0L);
        }
        if (gManufacturingPlan.getShopFloorHeaderMtsn() == null) {
            gManufacturingPlan.setShopFloorHeaderMtsn(0L);
        }
        manufacturingPlanDAO.saveOrUpdateManufacturingPlan(gManufacturingPlan, null);
        response.setUpdatedPlan(new ManufacturingPlanDTO(gManufacturingPlan));
        logger.error("TEMP : After saving MfgPlan");
        for (Map.Entry<Long, SnSpecInstructions> entry : instuctionRelList.entrySet()) {
             SnSpecInstructions newInst = snSpecInstDAO.getSpecificInstructionDetails(entry.getKey(), gManufacturingPlan.getBusinessUnit(), null);
             if(newInst != null){
                updateSnInstructionsDataSegments(newInst, entry.getValue());
            }
        }
        updateDataSegmentsForPlanZeroInstructions(dataSegmentsOfPlanZeroInsts, gManufacturingPlan.getBusinessUnit());

        if(!prevSpecInstPkToUpdatedSpecInstSn.isEmpty()) {
            //Copy operation time lapse data to have update specInstPk in their modulePk field
            prepareOperationTimeLapseDataAndCopyToNewSpecInst(prevSpecInstPkToUpdatedSpecInstSn, instructionList);
        }
        logger.error("TEMP : Done adding route to plan");
        return response;
    }

//    public RoutingUpdateResponseDTO copyPlanRouteSteps(MfgPlanApplyRoutingStepsRequestDTO req) throws Throwable {
//        //return copyPlanRouteSteps(req, null, false);
//        RoutingUpdateResponseDTO response = new RoutingUpdateResponseDTO();
//
//        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
//        GRouteCode rc = req.getRouteCode();
//        GRouteCode routeCode = gRouteCodeDAO.getRouteCodeDetail(rc.getRouteCode(), rc.getRouteRev(), rc.getRoutingSequenceId(), businessUnitList, "A",
//                rc.getPlanNumber(), rc.getPlanRevision(), rc.getMrpRouteRev(), rc.getAlternate());
//
//        List<GRouteOperationSteps> steps = gRouteCodeDAO.getRouteOperationDetail(
//                routeCode.getRouteCode(),
//                routeCode.getRouteRev(),
//                routeCode.getRoutingSequenceId(),
//                businessUnitList,
//                routeCode.getRouteNumber(),
//                routeCode.getPlanNumber(),
//                routeCode.getPlanRevision(),
//                routeCode.getMrpRouteRev(),
//                routeCode.getAlternate());
//
//        List<GRouteOperationSteps> addsteps = req.getOperationSteps();
//
//        long newRouteRev = routeCode.getRouteRev() + 1;
//
//        // remove any 'common operation', cannot add those via copy
//        Iterator iter = addsteps.iterator();
//        while (iter.hasNext()) {
//            GRouteOperationSteps addstep = (GRouteOperationSteps) iter.next();
//            GOperation addOperationRecord = operationDAO.getOperationByHist(addstep.getGOperationHistPk());
////            GOperation addOperationRecord = operationCodeService.getPlanSpecificOperation(addstep.getOperationCode(), addstep.getPlanNumber(), addstep.getPlanRevision(), businessUnitList);
////            if ( addOperationRecord == null || "T".equals(addOperationRecord.getCommonOperation())) {
////                iter.remove();
////            }
//            //twj - 2251 -jmw copy and step regardless of the operation Method
//            if ( addOperationRecord == null) {
//                iter.remove();
//            }
//        }
//
//        if (addsteps.isEmpty()) {
//            throw new RuntimeException("NO_VALID_STEPS_TO_ADD");
//        }
//
//        // get list of routeOperationSteps we need to remove because new items are coming in via copy
//        List<GRouteOperationSteps> toDeleteSteps = steps.stream().filter((s) -> (addsteps.stream().anyMatch((n) -> n.getStepOrder() == s.getStepOrder() && n.getStepOrderSub() == s.getStepOrderSub()))).collect( Collectors.toList());
//
//
//        GManufacturingPlan addPlan = null;
//        GManufacturingPlan mfgPlan = manufacturingPlanDAO.getManufacturingPlan(routeCode.getPlanNumber(), routeCode.getPlanRevision(), businessUnitList, null);
//
//        // 'delete' existing step/substep data
//        Date now = dateUtils.getCurrentUTCDate();
//        for ( GRouteOperationSteps delStep : toDeleteSteps ) {
//            // delete spec instructions
//            List<SnSpecInstructions> curInstructions = gRouteCodeDAO.getSnSpecInstForOperationAndPlan(delStep.getOperationCode(),
//                            mfgPlan.getPartNumber(), mfgPlan.getPartRevision(), mfgPlan.getPlanNumber(), mfgPlan.getPlanRevision(), delStep.getStepOrder(), delStep.getStepOrderSub(), businessUnitList);
//            for (SnSpecInstructions inst : curInstructions) {
//                inst.setRStatus("I");
//                inst.setSpecInstRev(inst.getSpecInstRev() + 1);
//                inst.setWhoModified(userInfo.getLoginId());
//                inst.setDateModified(now);
//                snSpecInstDAO.saveOrUpdateSnSpecInstruction(inst);
//            }
//
//            GOperation opRec = operationDAO.getOperation(delStep.getOperationCode(), delStep.getPlanNumber(), delStep.getPlanRevision(), businessUnitList);
//            if (opRec != null) {
//                opRec.setRStatus("I");
//                opRec.setRevision(opRec.getRevision() + 1);
//                opRec.setWhoModified(userInfo.getLoginId());
//                opRec.setDateModified(now);
//                operationDAO.saveOrUpdateOperationCode(opRec, false);
//            }
//
//        }
//        // copy existing steps that we're not deleting to new routeRev, effectively deleting those steps from current routing (still held in table)
//        for ( GRouteOperationSteps step : steps ) {
//            if (!toDeleteSteps.contains(step)) {
//                GRouteOperationSteps newstep = new GRouteOperationSteps();
//                copyProperties(step, newstep);
//                newstep.setGRouteOperationStepsPk(0);
//                newstep.setRouteRev(newRouteRev);
//                gRouteOperationStepsDAO.saveOrUpdateGRouteOperationSteps(newstep, true);
//            }
//        }
//
//        List<GOperation> oldOperationList = new ArrayList<>();
//        List<GOperation> newOperationList = new ArrayList<>();
//
//        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(req.getPlanNumber(), req.getPlanRevision(), businessUnitList, null);
//        Map<Long, SnSpecInstructions> newInstructionSnToOldInstructionMap = new HashMap<>();
//
//        Map<String, String> toDeleteStepsMap = new HashMap<>();
//        if (toDeleteSteps != null) {
//            for (GRouteOperationSteps step : toDeleteSteps) {
//                toDeleteStepsMap.put(getUniqueKeysForRouteOperationStep(step), step.getFromHost());
//            }
//        }
//
//        List<String> nonMatchingStepKeysFromHost = new ArrayList<>();
//        if(req.getNonMatchingStepsFromHost() != null) {
//            for(GRouteOperationSteps stepsFromHost : req.getNonMatchingStepsFromHost()) {
//                nonMatchingStepKeysFromHost.add(getUniqueKeysForRouteOperationStep(stepsFromHost));
//            }
//            if(isNullorEmpty(req.getCopyAsHostForNonMatchingStepsFromHost())) {
//                req.setCopyAsHostForNonMatchingStepsFromHost("F");
//            }
//        }
//
//        Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts = new HashMap<>();
//        Map<Long, Long> prevSpecInstPkToUpdatedSpecInstSn = new HashMap<>();
//        List<Long> previousSpecInstPkList = new ArrayList<>();
//
//        //copy new step/substep
//        for ( GRouteOperationSteps addstep : addsteps ) {
//
//            if ( addPlan == null ) {
//                addPlan = manufacturingPlanDAO.getManufacturingPlan(addstep.getPlanNumber(), addstep.getPlanRevision(), businessUnitList, null);
//            }
//
//            GOperation origOperation = operationDAO.getOperationByHist(addstep.getGOperationHistPk());
//            if(origOperation == null) {
//                continue;
//            }
////            GOperation oldOperationRecord = operationDAO.getOperation(addstep.getOperationCode(), addstep.getPlanNumber(), addstep.getPlanRevision(), businessUnitList);
//
//            oldOperationList.add(origOperation);
//
//            CloneOperationCodeRequestDTO reqc = new CloneOperationCodeRequestDTO();
//            reqc.setBusinessUnit(addstep.getBusinessUnit());
//            reqc.setOldPlan(addPlan);
//            reqc.setNewPlan(mfgPlan);
//            reqc.setOldOperationCode(addstep.getOperationCode());
//            reqc.setgRouteCode(routeCode);
//            reqc.setRouteStep(addstep);
//
////            GOperation origOperation = operationDAO.getOperationCodeForStep(addstep.getOperationCode(), businessUnitList, addstep.getPlanNumber(), addstep.getPlanRevision(), addstep.getOpcodeRevision());
//            long stepOrder = 0;
//            long stepOrderSub = 0;
//
//            List<GRouteOperationSteps> initAddsteps = req.getInitOperationSteps();
//
//            for(GRouteOperationSteps initAddstep : initAddsteps){
//                if(initAddstep.getGRouteOperationStepsPk() == addstep.getGRouteOperationStepsPk()){
//                    stepOrder = initAddstep.getStepOrder();
//                    stepOrderSub = initAddstep.getStepOrderSub();
//                    break;
//                }
//            }
//
//            List<SnSpecInstructions> instructionList = new ArrayList<>();
//            boolean shouldClonePlanZeroSpecificInst = cloneSpecInstForCurrentOpStep(addstep, plan, origOperation, instructionList, newInstructionSnToOldInstructionMap, businessUnitList, routeCode.getRouteCode(), routeCode.getRouteNumber(), stepOrder, stepOrderSub);
//
//            if (shouldClonePlanZeroSpecificInst && canClonePlanZeroSpecificInstAssociatedWithOpCode(origOperation)) {
//                //TODO: Time Lapse clone: Parameter passing
//                specInstructionService.cloneSpecicInstForOpStepWithPlanZero(
//                        addstep.getOperationCode(),
//                        addstep.getStepOrder(),
//                        addstep.getStepOrderSub(),
//                        plan.getPartNumber(),
//                        plan.getPartRevision(),
//                        plan.getPlanNumber(),
//                        plan.getPlanRevision(),
//                        plan.getMrpRouteRev(),
//                        plan.getAlternate(),
//                        plan.getBusinessUnit(),
//                       //origOperation,
//                        instructionList,
//                        dataSegmentsOfPlanZeroInsts,
//                        businessUnitList,
//                        routeCode.getRouteCode(),
//                        routeCode.getRouteNumber(),
//                        prevSpecInstPkToUpdatedSpecInstSn
////                        ,
////                        stepOrder,
////                        stepOrderSub
//                );
//            }
//
//            if (!instructionList.isEmpty()) {
//                operationDAO.saveObjectListOfOperationWithCapture(Collections.<Object>emptyList(), Collections.<GOperation>emptyList(), null, instructionList, Collections.<GRouteOperationSteps>emptyList(), new HashMap<>());
//            }
//
//            for(Map.Entry mapElement : prevSpecInstPkToUpdatedSpecInstSn.entrySet()) {
//                previousSpecInstPkList.add((Long) mapElement.getKey());
//                Long instructionPk = instructionList.stream().filter(record -> record.getSpecInstSn() == ((Long) mapElement.getValue()).longValue())
//                        .findFirst().orElse(new SnSpecInstructions())
//                        .getSnSpecInstructionsPk();
//                prevSpecInstPkToUpdatedSpecInstSn.put((Long) mapElement.getKey(), instructionPk);
//            }
//
//            GOperation newop = new GOperation();
//            GOperation existingOpCodeRecord = operationDAO.getOperation(addstep.getOperationCode(), req.getPlanNumber(), req.getPlanRevision(), businessUnitList);
//            if("T".equals(origOperation.getCommonOperation())) {
//                newop = null;
//            } else {
//                if (existingOpCodeRecord == null || "I".equals(existingOpCodeRecord.getRStatus())) {
//                    newop = operationCodeService.cloneOperationCode(reqc);
//                } else {
//                    newop = existingOpCodeRecord;
//                }
//            }
//            newOperationList.add(newop);
//
//            GRouteOperationSteps newstep = new GRouteOperationSteps();
//            copyProperties(addstep, newstep);
//            newstep.setGRouteOperationStepsPk(0);
//            newstep.setBusinessUnit(routeCode.getBusinessUnit());
//            newstep.setRouteCode(routeCode.getRouteCode());
//            newstep.setRouteNumber(routeCode.getRouteNumber());
//            newstep.setRouteRev(newRouteRev);
//            newstep.setRoutingSequenceId(routeCode.getRoutingSequenceId());
//            newstep.setPlanNumber(routeCode.getPlanNumber());
//            newstep.setPlanRevision(routeCode.getPlanRevision());
//            newstep.setMrpRouteRev(routeCode.getMrpRouteRev());
//            newstep.setAlternate(routeCode.getAlternate());
//
//            String key = getUniqueKeysForRouteOperationStep(addstep);
//            if (toDeleteStepsMap.get(key) != null) {
//                newstep.setFromHost(toDeleteStepsMap.get(key));
//            } else if(nonMatchingStepKeysFromHost.contains(key)) {
//                newstep.setFromHost(req.getCopyAsHostForNonMatchingStepsFromHost());
//            } else {
//                newstep.setFromHost("F");
//            }
//
//            if ("F".equals(newstep.getFromHost())) {
//                clearNonHostCopyStepHostFields(newstep);
//            }
//
//            if (newop != null) {
//                newstep.setOperationCode(newop.getOperationCode());
//                newstep.setOpcodeRevision(newop.getRevision());
//                newstep.setGOperationHistPk(newop.getGOperationHistPk());
//            } else if (origOperation != null) {
//                // newop appears null when operation is common, so operation is not cloned
//                newstep.setOperationCode(origOperation.getOperationCode());
//                newstep.setOpcodeRevision(origOperation.getRevision());
//                newstep.setGOperationHistPk(origOperation.getGOperationHistPk());
//            }
//
//            gRouteOperationStepsDAO.saveOrUpdateGRouteOperationSteps(newstep, true);
//        }
//
//        routeCode.setRStatus("I");
//        routeCode.setWhoModified(userInfo.getLoginId());
//        routeCode.setDateModified(now);
//        gRouteCodeDAO.saveOrUpdateRouteCode(routeCode, false);
//
//        GRouteCode newRouteCode = new GRouteCode();
//        copyProperties(routeCode, newRouteCode);
//        newRouteCode.setGRouteCodePk(0);
//        newRouteCode.setRStatus("A");
//        newRouteCode.setRouteRev(newRouteRev);
//        newRouteCode.setWhoModified(userInfo.getLoginId());
//        newRouteCode.setDateModified(now);
//        gRouteCodeDAO.saveOrUpdateRouteCode(newRouteCode, true);
//
//        for (Map.Entry<Long, SnSpecInstructions> entry : newInstructionSnToOldInstructionMap.entrySet()) {
//            SnSpecInstructions newInst = snSpecInstDAO.getSpecificInstructionDetails(entry.getKey(), req.getBusinessUnit(), null);
//            if(newInst != null){
//                updateSnInstructionsDataSegments(newInst, entry.getValue());
//            }
//        }
//
//        updateDataSegmentsForPlanZeroInstructions(dataSegmentsOfPlanZeroInsts, req.getBusinessUnit());
//
//        if(!prevSpecInstPkToUpdatedSpecInstSn.isEmpty()) {
//            //Copy operation time lapse data to have update specInstPk in their modulePk field
//            customDataCaptureService.copyOperationTimeLapseDataFromPreviousRecToUpdatedRec(prevSpecInstPkToUpdatedSpecInstSn, previousSpecInstPkList);
//        }
//
//        customDataCaptureService.copyOperationTimeLapseEventData(oldOperationList, newOperationList);
//
//        response.setRouteCode(newRouteCode);
//        response.setOperationSteps(gRouteCodeDAO.getRouteOperationDetail(newRouteCode.getRouteCode(), newRouteCode.getRouteRev(), newRouteCode.getRoutingSequenceId(), businessUnitList, newRouteCode.getRouteNumber(),
//                newRouteCode.getPlanNumber(), newRouteCode.getPlanRevision(), newRouteCode.getMrpRouteRev(), newRouteCode.getAlternate()));
//
//        return response;
//    }

    @Transactional
    public RoutingUpdateResponseDTO copyPlanRouteSteps(MfgPlanApplyRoutingStepsRequestDTO req) throws Throwable {
        RoutingUpdateResponseDTO response = new RoutingUpdateResponseDTO();

        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        GRouteCode rc = req.getRouteCode();
        GRouteCode routeCode = gRouteCodeDAO.getRouteCodeDetail(rc.getRouteCode(), rc.getAuditTrailRevision(), rc.getRoutingSequenceId(), businessUnitList, "A",
                rc.getPlanNumber(), rc.getPlanRevision(), rc.getRoutingRevision(), rc.getAlternate());

        if (routeCode == null) {
            response.setMessage("Route code not found for the given parameters.");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            return response;
        }

        List<GRouteOperationSteps> steps = gRouteCodeDAO.getRouteOperationDetail(routeCode.getRouteCode(), routeCode.getAuditTrailRevision(), routeCode.getRoutingSequenceId(), businessUnitList,
                routeCode.getRouteNumber(), routeCode.getPlanNumber(), routeCode.getPlanRevision(), routeCode.getRoutingRevision(), routeCode.getAlternate());

        List<GRouteOperationSteps> addsteps = req.getOperationSteps();

        long newRouteRev = routeCode.getAuditTrailRevision() + 1;

        // Optimization 1: Create a map of histPk to operation for quick lookup
        Map<Long, GOperation> operationByHistPkMap = getOperationByHistPkMap(addsteps);

        // Optimization 2: Remove invalid steps and validate operations
        removeInvalidSteps(addsteps, operationByHistPkMap);

        // Optimization 3: Create a map for quick lookup of steps to delete
        List<GRouteOperationSteps> toDeleteSteps = getToDeleteSteps(steps, addsteps);

        GManufacturingPlan mfgPlan = manufacturingPlanDAO.getManufacturingPlan(routeCode.getPlanNumber(), routeCode.getPlanRevision(), businessUnitList, null);

        // 'delete' existing step/substep data
        Date now = dateUtils.getCurrentUTCDate();
        deleteSnSpecInstructionAndOperationCode(toDeleteSteps, mfgPlan, now, businessUnitList);

        // Optimization 4: Save new steps efficiently
        saveNewStep(steps, toDeleteSteps, newRouteRev);

        List<GOperation> oldOperationList = new ArrayList<>();
        List<GOperation> newOperationList = new ArrayList<>();

        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(req.getPlanNumber(), req.getPlanRevision(), businessUnitList, null);
        Map<Long, SnSpecInstructions> newInstructionSnToOldInstructionMap = new HashMap<>();

        Map<String, String> toDeleteStepsMap = getToDeleteStepsMap(toDeleteSteps);
        List<String> nonMatchingStepKeysFromHost = getNonMatchingStepKeysFromHost(req);

        Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts = new HashMap<>();
        Map<Long, Long> prevSpecInstPkToUpdatedSpecInstSn = new HashMap<>();
        List<Long> previousSpecInstPkList = new ArrayList<>();

        // Optimization 5: Create a map for quick lookup of initial steps
        Map<Long, GRouteOperationSteps> initStepsMap = getInitStepsMap(req);

        // Optimization 6: Get Add Plan effectively
        GManufacturingPlan addPlan = getAddPlan(addsteps, businessUnitList);

        // Optimization 7: Fetch operations for quick lookup
        Map<String, GOperation> operationCodeMap = getOperationCodeMap(addsteps, req, businessUnitList);

        // Pre-fetch snSetup once for all steps (Fix 3a: avoid per-step DB call)
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(plan.getBusinessUnit());

        // Pre-fetch dest instruction existence keys and source instructions (Fix 2: avoid N+1 GROUP BY scans)
        Set<String> preloadedDestInstKeys = buildDestInstKeys(plan, snSetup.getSubstWorkOrder(), businessUnitList);
        Map<Long, List<SnSpecInstructions>> preloadedSrcInstructionsByPlanNumber = buildSrcInstructionsMap(addsteps, businessUnitList);

        List<GRouteOperationSteps> newStepsList = new ArrayList<>();

        //copy new step/substep
        for (GRouteOperationSteps addstep : addsteps) {
            GOperation origOperation = operationByHistPkMap.get(addstep.getGOperationHistPk());
            if(origOperation == null) {
                continue;
            }

            oldOperationList.add(origOperation);

            CloneOperationCodeRequestDTO reqc = getCloneOperationCodeRequestDTO(addstep, addPlan, mfgPlan, routeCode);

            long stepOrder = 0;
            long stepOrderSub = 0;

            // Use the map for quick lookup instead of iterating
            GRouteOperationSteps initAddstep = initStepsMap.get(addstep.getGRouteOperationStepsPk());
            if (initAddstep != null) {
                stepOrder = initAddstep.getStepOrder();
                stepOrderSub = initAddstep.getStepOrderSub();
            }

            List<SnSpecInstructions> instructionList = new ArrayList<>();
            boolean shouldClonePlanZeroSpecificInst = cloneSpecInstForCurrentOpStep(addstep, plan, origOperation, instructionList, newInstructionSnToOldInstructionMap, businessUnitList, routeCode.getRouteCode(), routeCode.getRouteNumber(), stepOrder, stepOrderSub, snSetup, preloadedDestInstKeys, preloadedSrcInstructionsByPlanNumber);

            if (shouldClonePlanZeroSpecificInst && canClonePlanZeroSpecificInstAssociatedWithOpCode(origOperation)) {
                //TODO: Time Lapse clone: Parameter passing
                specInstructionService.cloneSpecicInstForOpStepWithPlanZero( addstep.getOperationCode(), addstep.getStepOrder(), addstep.getStepOrderSub(), plan.getPartNumber(), plan.getPartRevision(),
                        plan.getPlanNumber(), plan.getPlanRevision(), plan.getRoutingRevision(), plan.getAlternate(), plan.getBusinessUnit(), instructionList, dataSegmentsOfPlanZeroInsts, businessUnitList,  // TFS-2506384: Changed from getMrpRouteRev()
                        routeCode.getRouteCode(), routeCode.getRouteNumber(), prevSpecInstPkToUpdatedSpecInstSn
                );
            }

            if (!instructionList.isEmpty()) {
                operationDAO.saveObjectListOfOperationWithCaptureInCurrentTransaction(Collections.<Object>emptyList(), Collections.<GOperation>emptyList(), null, instructionList, Collections.<GRouteOperationSteps>emptyList(), new HashMap<>());
            }

            // Optimization 8: Use a map for faster lookup instead of stream filtering each time
            updatePrevSpecInstPkToUpdatedSpecInstSn(prevSpecInstPkToUpdatedSpecInstSn, previousSpecInstPkList, instructionList);

            // Optimization 9: Efficient operation lookup and creation
            GOperation newop = getNewOp(req, businessUnitList, origOperation, addstep, reqc, operationCodeMap);
            newOperationList.add(newop);

            // Create and configure new step
            GRouteOperationSteps newstep = getNewStep(routeCode, addstep, newRouteRev, toDeleteStepsMap, nonMatchingStepKeysFromHost, req, origOperation, newop);
            newStepsList.add(newstep);
        }

        // Optimization 11: Batch save
        gRouteOperationStepsDAO.saveOrUpdateGRouteOperationStepsList(newStepsList, true);

        GRouteCode newRouteCode = getNewRouteCode(routeCode, now, newRouteRev);

        // Process instruction data segments in batch if possible
        updateNewInstruction(newInstructionSnToOldInstructionMap, req);

        updateDataSegmentsForPlanZeroInstructions(dataSegmentsOfPlanZeroInsts, req.getBusinessUnit());

        if (!prevSpecInstPkToUpdatedSpecInstSn.isEmpty()) {
            //Copy operation time lapse data to have update specInstPk in their modulePk field
            customDataCaptureService.copyOperationTimeLapseDataFromPreviousRecToUpdatedRec(prevSpecInstPkToUpdatedSpecInstSn, previousSpecInstPkList);
        }

        customDataCaptureService.copyOperationTimeLapseEventData(oldOperationList, newOperationList);

        response.setRouteCode(newRouteCode);
        response.setOperationSteps(gRouteCodeDAO.getRouteOperationDetail(newRouteCode.getRouteCode(), newRouteCode.getAuditTrailRevision(), newRouteCode.getRoutingSequenceId(), businessUnitList, newRouteCode.getRouteNumber(),
                newRouteCode.getPlanNumber(), newRouteCode.getPlanRevision(), newRouteCode.getRoutingRevision(), newRouteCode.getAlternate()));

        return response;
    }

    private Map<Long, GOperation> getOperationByHistPkMap(List<GRouteOperationSteps> addsteps) {
        // Batch fetch operations by history PKs
        Set<Long> histPkSet = addsteps.stream()
                .map(GRouteOperationSteps::getGOperationHistPk)
                .collect(Collectors.toSet());

        // Create a map of histPk to operation for quick lookup
        Map<Long, GOperation> operationByHistPkMap = new HashMap<>();
        for (Long histPk : histPkSet) {
            GOperation operation = operationDAO.getOperationByHist(histPk);
            if (operation != null) {
                operationByHistPkMap.put(histPk, operation);
            }
        }
        return operationByHistPkMap;
    }

    private void removeInvalidSteps(List<GRouteOperationSteps> addsteps, Map<Long, GOperation> operationByHistPkMap) {
        // Track step order and sub-step order combinations we've already seen
        Map<String, Boolean> stepOrderMap = new HashMap<>();

        // remove any invalid steps, cannot add those via copy
        Iterator<GRouteOperationSteps> iter = addsteps.iterator();
        while (iter.hasNext()) {
            GRouteOperationSteps addstep = iter.next();
            GOperation addOperationRecord = operationByHistPkMap.get(addstep.getGOperationHistPk());
            //twj - 2251 -jmw copy and step regardless of the operation Method
            if (addOperationRecord == null) {
                iter.remove();
            }

            // Check for duplicate step order and sub-step order
            String stepKey = addstep.getStepOrder() + "_" + addstep.getStepOrderSub();
            if (stepOrderMap.containsKey(stepKey)) {
                // This is a duplicate, remove it
                iter.remove();
            } else {
                // First occurrence, mark it as seen
                stepOrderMap.put(stepKey, true);
            }
        }

        if (addsteps.isEmpty()) {
            throw new RuntimeException("NO_VALID_STEPS_TO_ADD");
        }
    }

    private List<GRouteOperationSteps> getToDeleteSteps(List<GRouteOperationSteps> steps, List<GRouteOperationSteps> addsteps) {
        // Create a map for quick lookup of steps to delete
        Map<String, GRouteOperationSteps> stepsToDeleteMap = new HashMap<>();
        for (GRouteOperationSteps step : steps) {
            String key = step.getStepOrder() + "_" + step.getStepOrderSub();
            stepsToDeleteMap.put(key, step);
        }

        // get list of routeOperationSteps we need to remove because new items are coming in via copy
        List<GRouteOperationSteps> toDeleteSteps = new ArrayList<>();
        for (GRouteOperationSteps addStep : addsteps) {
            String key = addStep.getStepOrder() + "_" + addStep.getStepOrderSub();
            GRouteOperationSteps stepToDelete = stepsToDeleteMap.get(key);
            if (stepToDelete != null) {
                toDeleteSteps.add(stepToDelete);
            }
        }
        return toDeleteSteps;
    }

    private void deleteSnSpecInstructionAndOperationCode(List<GRouteOperationSteps> toDeleteSteps, GManufacturingPlan mfgPlan, Date now, List<String> businessUnitList) {
        //Batch process instructions and operations for deletion
        for (GRouteOperationSteps delStep : toDeleteSteps) {
            // delete spec instructions
            List<SnSpecInstructions> curInstructions = gRouteCodeDAO.getSnSpecInstForOperationAndPlan(delStep.getOperationCode(),
                    mfgPlan.getPartNumber(), mfgPlan.getPartRevision(), mfgPlan.getPlanNumber(), mfgPlan.getPlanRevision(), delStep.getStepOrder(), delStep.getStepOrderSub(), businessUnitList);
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
    }

    private GManufacturingPlan getAddPlan(List<GRouteOperationSteps> addsteps, List<String> businessUnitList) {
        GManufacturingPlan addPlan = null;
        if (!addsteps.isEmpty()) {
            for (GRouteOperationSteps step : addsteps) {
                if (step != null && step.getPlanNumber() != null && step.getPlanRevision() != null) {
                    addPlan = manufacturingPlanDAO.getManufacturingPlan(step.getPlanNumber(), step.getPlanRevision(), businessUnitList, null);
                    if (addPlan != null) {
                        break;
                    }
                }
            }
        }
        return addPlan;
    }

    private Map<String, GOperation> getOperationCodeMap(List<GRouteOperationSteps> addsteps, MfgPlanApplyRoutingStepsRequestDTO req, List<String> businessUnitList) {
        Set<String> operationCodesForBatchLookup = new HashSet<>();
        for (GRouteOperationSteps step : addsteps) {
            if (step != null && step.getOperationCode() != null) {
                operationCodesForBatchLookup.add(step.getOperationCode());
            }
        }

        //Optimization 10: Use the batch query method to fetch operations
        List<GOperation> operations = operationDAO.getOperationList(
                new ArrayList<>(operationCodesForBatchLookup),
                req.getPlanNumber(),
                req.getPlanRevision(),
                businessUnitList
        );

        Map<String, GOperation> operationCodeMap = new HashMap<>();
        for (GOperation op : operations) {
            if (op != null) {
                operationCodeMap.put(op.getOperationCode(), op);
            }
        }

        return operationCodeMap;
    }

    private void saveNewStep(List<GRouteOperationSteps> steps, List<GRouteOperationSteps> toDeleteSteps, long newRouteRev) {
        // Create a set of PKs for O(1) lookups
        Set<Long> toDeleteStepsPkSet = toDeleteSteps.stream()
                .map(GRouteOperationSteps::getGRouteOperationStepsPk)
                .collect(Collectors.toSet());

        // copy existing steps that we're not deleting to new routeRev
        List<GRouteOperationSteps> stepsToSave = new ArrayList<>();
        for (GRouteOperationSteps step : steps) {
            if (!toDeleteStepsPkSet.contains(step.getGRouteOperationStepsPk())) {
                GRouteOperationSteps newstep = new GRouteOperationSteps();
                copyProperties(step, newstep);
                newstep.setGRouteOperationStepsPk(0);
                newstep.setAuditTrailRevision(newRouteRev);
                stepsToSave.add(newstep);
            }
        }
        if (!stepsToSave.isEmpty()) {
            gRouteOperationStepsDAO.saveOrUpdateGRouteOperationStepsList(stepsToSave, true);
        }
    }

    private Map<String, String> getToDeleteStepsMap(List<GRouteOperationSteps> toDeleteSteps) {
        Map<String, String> toDeleteStepsMap = new HashMap<>();
        for (GRouteOperationSteps step : toDeleteSteps) {
            toDeleteStepsMap.put(getUniqueKeysForRouteOperationStep(step), step.getFromHost());
        }
        return toDeleteStepsMap;
    }

    private List<String> getNonMatchingStepKeysFromHost(MfgPlanApplyRoutingStepsRequestDTO req) {
        List<String> nonMatchingStepKeysFromHost = new ArrayList<>();
        if(req.getNonMatchingStepsFromHost() != null) {
            for(GRouteOperationSteps stepsFromHost : req.getNonMatchingStepsFromHost()) {
                nonMatchingStepKeysFromHost.add(getUniqueKeysForRouteOperationStep(stepsFromHost));
            }
            if(isNullorEmpty(req.getCopyAsHostForNonMatchingStepsFromHost())) {
                req.setCopyAsHostForNonMatchingStepsFromHost("F");
            }
        }
        return nonMatchingStepKeysFromHost;
    }

    private Map<Long, GRouteOperationSteps> getInitStepsMap(MfgPlanApplyRoutingStepsRequestDTO req) {
        Map<Long, GRouteOperationSteps> initStepsMap = new HashMap<>();
        if (req.getInitOperationSteps() != null) {
            for (GRouteOperationSteps initStep : req.getInitOperationSteps()) {
                initStepsMap.put(initStep.getGRouteOperationStepsPk(), initStep);
            }
        }
        return initStepsMap;
    }

    private Set<String> buildDestInstKeys(GManufacturingPlan plan, String workOrder, List<String> businessUnitList) {
        List<SnSpecInstructions> instructions = manufacturingPlanDAO.getAllSpecInstForPlanBatch(
                plan.getPlanNumber(), plan.getPlanRevision(), businessUnitList, workOrder);
        Set<String> keys = new HashSet<>();
        for (SnSpecInstructions inst : instructions) {
            if (inst.getOperationCode() != null && inst.getStepOrder() != null && inst.getStepOrderSub() != null) {
                keys.add(inst.getOperationCode() + "_" + inst.getStepOrder() + "_" + inst.getStepOrderSub());
            }
        }
        return keys;
    }

    private Map<Long, List<SnSpecInstructions>> buildSrcInstructionsMap(List<GRouteOperationSteps> addsteps, List<String> businessUnitList) {
        Map<Long, Long> planNumberToRevision = new LinkedHashMap<>();
        for (GRouteOperationSteps step : addsteps) {
            if (step.getPlanNumber() != null && step.getPlanNumber() > 0) {
                planNumberToRevision.put(step.getPlanNumber(), step.getPlanRevision());
            }
        }
        Map<Long, List<SnSpecInstructions>> result = new HashMap<>();
        for (Map.Entry<Long, Long> entry : planNumberToRevision.entrySet()) {
            result.put(entry.getKey(),
                    manufacturingPlanDAO.getAllSpecInstForPlanBatch(entry.getKey(), entry.getValue(), businessUnitList, "N/A"));
        }
        return result;
    }

    private List<SnSpecInstructions> filterSourceInstructions(List<SnSpecInstructions> allInstructions,
                                                               String operationCode,
                                                               boolean withNoRouteCode,
                                                               long stepOrder,
                                                               long stepOrderSub,
                                                               boolean includeInstructionsWithNoSteps) {
        List<SnSpecInstructions> result = new ArrayList<>();
        for (SnSpecInstructions inst : allInstructions) {
            if (!operationCode.equals(inst.getOperationCode())) {
                continue;
            }
            boolean normalMatch = inst.getStepOrder() != null && inst.getStepOrderSub() != null
                    && inst.getStepOrder() == stepOrder && inst.getStepOrderSub() == stepOrderSub;
            boolean noStepMatch = includeInstructionsWithNoSteps
                    && inst.getStepOrder() == null && inst.getStepOrderSub() == null;
            if (!normalMatch && !noStepMatch) {
                continue;
            }
            if (withNoRouteCode && inst.getRouteCode() != null && !inst.getRouteCode().isEmpty()) {
                continue;
            }
            result.add(inst);
        }
        return result;
    }

    private CloneOperationCodeRequestDTO getCloneOperationCodeRequestDTO(GRouteOperationSteps addstep, GManufacturingPlan addPlan, GManufacturingPlan mfgPlan, GRouteCode routeCode) {
        CloneOperationCodeRequestDTO reqc = new CloneOperationCodeRequestDTO();
        reqc.setBusinessUnit(addstep.getBusinessUnit());
        reqc.setOldPlan(addPlan);
        reqc.setNewPlan(mfgPlan);
        reqc.setOldOperationCode(addstep.getOperationCode());
        reqc.setgRouteCode(routeCode);
        reqc.setRouteStep(addstep);
        return reqc;
    }

    private Map<Long, SnSpecInstructions> getSpecInstSnToInstructionMap(List<SnSpecInstructions> instructionList){
        Map<Long, SnSpecInstructions> specInstSnToInstructionMap = instructionList.isEmpty() ?
                Collections.emptyMap() :
                instructionList.stream().collect(Collectors.toMap(
                        SnSpecInstructions::getSpecInstSn,
                        instruction -> instruction,
                        (existing, replacement) -> existing
                ));
        return specInstSnToInstructionMap;
    }

    private void updatePrevSpecInstPkToUpdatedSpecInstSn(Map<Long, Long> prevSpecInstPkToUpdatedSpecInstSn, List<Long> previousSpecInstPkList, List<SnSpecInstructions> instructionList) {
        Map<Long, SnSpecInstructions> specInstSnToInstructionMap = getSpecInstSnToInstructionMap(instructionList);

        for (Map.Entry<Long, Long> entry : prevSpecInstPkToUpdatedSpecInstSn.entrySet()) {
            Long oldPk = entry.getKey();
            Long newSn = entry.getValue();
            previousSpecInstPkList.add(oldPk);

            //Use the map for faster lookup instead of stream filtering each time
            SnSpecInstructions instruction = specInstSnToInstructionMap.get(newSn);
            Long newPk = (instruction != null) ? instruction.getSnSpecInstructionsPk() : 0L;
            prevSpecInstPkToUpdatedSpecInstSn.put(oldPk, newPk);
        }
    }

    private GOperation getNewOp(MfgPlanApplyRoutingStepsRequestDTO req, List<String> businessUnitList, GOperation origOperation,
                                GRouteOperationSteps addstep, CloneOperationCodeRequestDTO reqc, Map<String, GOperation> operationCodeMap) throws Exception {
        GOperation newop = null;
        boolean isCommonOperation = "T".equals(origOperation.getCommonOperation());
        if (!isCommonOperation) {
            GOperation existingOpCodeRecord = operationCodeMap.get(addstep.getOperationCode());
            if (existingOpCodeRecord == null || "I".equals(existingOpCodeRecord.getRStatus())) {
                newop = operationCodeService.cloneOperationCode(reqc);
            } else {
                newop = existingOpCodeRecord;
            }
        }
        return newop;
    }

    private void updateNewInstruction(Map<Long, SnSpecInstructions> newInstructionSnToOldInstructionMap, MfgPlanApplyRoutingStepsRequestDTO req) throws Throwable {
        // Process instruction data segments in batch if possible
        if (!newInstructionSnToOldInstructionMap.isEmpty()) {
            for (Map.Entry<Long, SnSpecInstructions> entry : newInstructionSnToOldInstructionMap.entrySet()) {
                SnSpecInstructions newInst = snSpecInstDAO.getSpecificInstructionDetails(entry.getKey(), req.getBusinessUnit(), null);
                if (newInst != null) {
                    updateSnInstructionsDataSegments(newInst, entry.getValue());
                }
            }
        }
    }

    private GRouteOperationSteps getNewStep(GRouteCode routeCode, GRouteOperationSteps addstep, long newRouteRev, Map<String, String> toDeleteStepsMap, List<String> nonMatchingStepKeysFromHost,
                                            MfgPlanApplyRoutingStepsRequestDTO req, GOperation origOperation, GOperation newop) {
        GRouteOperationSteps newstep = new GRouteOperationSteps();
        copyProperties(addstep, newstep);
        newstep.setGRouteOperationStepsPk(0);
        newstep.setBusinessUnit(routeCode.getBusinessUnit());
        newstep.setRouteCode(routeCode.getRouteCode());
        newstep.setRouteNumber(routeCode.getRouteNumber());
        newstep.setAuditTrailRevision(newRouteRev);
        newstep.setRoutingSequenceId(routeCode.getRoutingSequenceId());
        newstep.setPlanNumber(routeCode.getPlanNumber());
        newstep.setPlanRevision(routeCode.getPlanRevision());
        newstep.setRoutingRevision(routeCode.getRoutingRevision());
        newstep.setAlternate(routeCode.getAlternate());

        String key = getUniqueKeysForRouteOperationStep(addstep);
        String fromHost = toDeleteStepsMap.get(key);
        if (fromHost != null) {
            newstep.setFromHost(fromHost);
        } else if (nonMatchingStepKeysFromHost.contains(key)) {
            newstep.setFromHost(req.getCopyAsHostForNonMatchingStepsFromHost());
        } else {
            newstep.setFromHost("F");
        }

        if ("F".equals(newstep.getFromHost())) {
            clearNonHostCopyStepHostFields(newstep);
        }

        // Set operation code details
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
        return newstep;
    }

    private GRouteCode getNewRouteCode(GRouteCode routeCode, Date now, long newRouteRev) {
        routeCode.setRStatus("I");
        routeCode.setWhoModified(userInfo.getLoginId());
        routeCode.setDateModified(now);
        gRouteCodeDAO.saveOrUpdateRouteCodeInCurrentTransaction(routeCode, false);
        GRouteCode newRouteCode = new GRouteCode();
        copyProperties(routeCode, newRouteCode);
        newRouteCode.setGRouteCodePk(0);
        newRouteCode.setRStatus("A");
        newRouteCode.setAuditTrailRevision(newRouteRev);
        newRouteCode.setWhoModified(userInfo.getLoginId());
        newRouteCode.setDateModified(now);
        gRouteCodeDAO.saveOrUpdateRouteCodeInCurrentTransaction(newRouteCode, true);
        return newRouteCode;
    }
    
    private void clearNonHostCopyStepHostFields(GRouteOperationSteps newStep) {
        newStep.setHostMrpType(null);
        newStep.setHostLastImportDate(null);
        newStep.setHostOrganization(null);
        newStep.setHostItemid(0L);
    }
    
    private void clearNonHostCopyStepHostFields(GWorkOrderOperationSteps newStep) {
        newStep.setHostMrpType(null);
        newStep.setHostLastImportDate(null);
        newStep.setHostOrganization(null);
        newStep.setHostItemid(0L);
    }

    public String getUniqueKeysForRouteOperationStep(GRouteOperationSteps step) {
        return step.getStepOrder() + "#" + step.getStepOrderSub();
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
                req.getRouteCode().getAuditTrailRevision(),
                req.getRouteCode().getRoutingSequenceId(),
                businessUnitList,
                req.getRouteCode().getRouteNumber(),
                req.getRouteCode().getPlanNumber(),
                req.getRouteCode().getPlanRevision()- decrementRevision,
                req.getRouteCode().getRoutingRevision(),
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
                        true, saveObjectList, customRecords, userInfo.getBusinessUnit());
                } else {
                    step.setGOperationHistPk(origOperation.getGOperationHistPk());
                    step.setOpcodeRevision(origOperation.getRevision());
                }
                if(gOp != null) {
                    oldOperationList.add(gOp);
                    if(!operationsForWhichInstructionsCloned.contains(step.getOperationCode())) {
                        operationsForWhichInstructionsCloned.add(step.getOperationCode());
                        List<SnSpecInstructions> instructions = gRouteCodeDAO.getSnSpecInstForOperationAndPlan(step.getOperationCode(),
                                latestPlan.getPartNumber(), latestPlan.getPartRevision(), latestPlan.getPlanNumber(), latestPlan.getPlanRevision(), null, null, businessUnitList);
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
                            instruction.setDateModified(dateUtils.getCurrentUTCDate());
                            instruction.setRecordChanged("F");
                            specInstructionService.copyAttachmentsAndUpdateDmWhereUsed(instruction, true);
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
                                instruction.setDateModified(dateUtils.getCurrentUTCDate());
                                specInstructionService.copyAttachmentsAndUpdateDmWhereUsed(instruction, true);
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
        
        response.setRouteCode(gRouteCodeDAO.getRouteCodeDetail(routeNew.getRouteCode(), routeNew.getAuditTrailRevision(), routeNew.getRoutingSequenceId(), businessUnitList, "A",
                routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getRoutingRevision(), routeNew.getAlternate()));
        response.setOperationSteps(gRouteCodeDAO.getRouteOperationDetail(routeNew.getRouteCode(), routeNew.getAuditTrailRevision(), routeNew.getRoutingSequenceId(), businessUnitList, routeNew.getRouteNumber(),
                routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getRoutingRevision(), routeNew.getAlternate()));
        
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
    
    public RoutingUpdateResponseDTO removeRoutingFromPlan(MfgPlanApplyRoutingStepsRequestDTO req) throws SQLException, IOException {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        RoutingUpdateResponseDTO response = new RoutingUpdateResponseDTO();
        List<Object> saveObjectList = new ArrayList<>();
        GRouteCode routeCode = gRouteCodeDAO.getRouteCodeByManufacturingPlan(req.getPlanNumber(), req.getPlanRevision(), businessUnitList);
        long planNumber = routeCode.getPlanNumber();
        long planRevision = routeCode.getPlanRevision();
        routeCode.setRStatus("I");

        // TFS-2506384: Update manufacturing plan header when removing routing
        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(planNumber, planRevision, businessUnitList, null);
        if (plan != null) {
            // Set Routing Revision to 'NEW'
            plan.setRoutingRevision("NEW");

            // Set Route Number to 1
            plan.setRouteNumber(1);

            // Set Alternate to blank
            plan.setAlternate("");

            // TODO TFS-2506384: Verify if Part Revision should also be cleared for DELTEK interface when removing routing
            // If DELTEK requires Part Revision to match Routing Revision, consider clearing Part Revision here as well

            // Save the updated plan
            SaveUpdateManufacturingPlanRequestDTO savePlanReq = new SaveUpdateManufacturingPlanRequestDTO();
            savePlanReq.setManufacturingPlan(plan);
            savePlanReq.setActivateOrInactivate(false);
            saveUpdateManufacturingPlan(savePlanReq);

            // TFS-2506384: Set the updated plan in response so client can update the header
            response.setUpdatedPlan(new ManufacturingPlanDTO(plan));
        }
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
                routeCode.getAuditTrailRevision(),
                routeCode.getRoutingSequenceId(),
                businessUnitList,
                routeCode.getRouteNumber(),
                planNumber,
                planRevision,
                routeCode.getRoutingRevision(),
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
        
        response.setRouteCode(gRouteCodeDAO.getRouteCodeDetail(routeCode.getRouteCode(), routeCode.getAuditTrailRevision(), routeCode.getRoutingSequenceId(), businessUnitList, "A",
                routeCode.getPlanNumber(), routeCode.getPlanRevision(), routeCode.getRoutingRevision(), routeCode.getAlternate()));
        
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
            latestPlan.setDateModified(dateUtils.getCurrentUTCDate());
            latestPlan.setWhoModified(userInfo.getLoginId());
            latestPlan.setgManufacturingPlanPk(0);
            latestPlan.setChangeCommentsMtsn(0);
            latestPlan.setChangeCommentsAttachmentGrp(0);
            latestPlan.setCmRecordPk(null);
            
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
            changeRecord.setDateModified(dateUtils.getCurrentUTCDate());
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
            changeRecord.setDateModified(dateUtils.getCurrentUTCDate());
            changeRecord.setWhoModified(userInfo.getLoginId());
            changeRecord.setChanged("T");
        }

        return changeRecord;
    }
    
    public SaveUpdateManufacturingPlanResponseDTO saveUpdateManufacturingPlan(SaveUpdateManufacturingPlanRequestDTO request) throws InvalidParameterException, IOException {
        SaveUpdateManufacturingPlanResponseDTO response = new SaveUpdateManufacturingPlanResponseDTO();
        GManufacturingPlan manufacturinPlan = request.getManufacturingPlan();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        if(manufacturinPlan != null) {
            String errorMessage = manufacturingPlanValidationCheck(request, businessUnitList);
            if(isNullorEmpty(errorMessage)) {
                List<Object> additionalObjectsToSave = new ArrayList();
                GItemMasterExt gItemMasterExtToSave = null;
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
                        gItemMasterExtToSave = itemMasterExt;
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
                    // TCS-2982 We pass 0 into saveMemoHtml to prevent application from inactivating the previous Memo associated with Plan Comments.
                    manufacturinPlan.setPlanCommentsMtsn(memoService.saveMemoHtml("G", manufacturinPlan.getBusinessUnit(), request.getPlanCommentsText(), 0L, false));
                }
                if (request.isShopFloorHeaderTextUpdated()) {
                    manufacturinPlan.setShopFloorHeaderMtsn(memoService.saveMemoHtml("G", manufacturinPlan.getBusinessUnit(), request.getShopFloorHeaderText(), manufacturinPlan.getShopFloorHeaderMtsn(), false));
                }

                manufacturinPlan.setWhoModified(userInfo.getLoginId());
                manufacturinPlan.setDateModified(dateUtils.getCurrentUTCDate());

                manufacturingPlanDAO.saveOrUpdateManufacturingPlan(manufacturinPlan, additionalObjectsToSave);
                if (gItemMasterExtToSave != null) {
                    GItemMaster gItemMaster = itemDAO.getItemMasterActiveInactive(gItemMasterExtToSave.getPartNumber(),
                            List.of(gItemMasterExtToSave.getBusinessUnit()));
                    if (gItemMaster != null) {
                        gItemMaster.setWhoModified(userInfo.getLoginId());
                        gItemMaster.setDateModified(dateUtils.getCurrentUTCDate());
                        itemDAO.saveOrUpdateItemMasterWithAudit(gItemMaster, gItemMasterExtToSave);
                    }
                }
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

        // TFS-2506384: Changed from getMrpRouteRev() to getRoutingRevision()
        if (isNullorEmpty(manufacturingPlan.getRoutingRevision())) {
            errorMessage = "ENTER_ROUTING_REVISION";  // TFS-2506384: Changed from ENTER_MRP_REVISION
        }

        if (manufacturingPlan.getRouteNumber() <= 0) {
           errorMessage = "PLEASE_ENTER_A_NUMERIC_VALUE_IN_THE_ROUTING_NUMBER_FIELD_BEFORE_CONTINUING";
        }

        if(isNullorEmpty(errorMessage) && "A".equals(manufacturingPlan.getrStatus())) { // TWJ-1511: Allow deletion of duplication records
            List<GManufacturingPlan> plansWithSimilarHeader = manufacturingPlanDAO.getManufacturingPlans(
                    null,
                    null,
                    manufacturingPlan.getPartNumber(),
                    manufacturingPlan.getPartRevision(),
                    manufacturingPlan.getRoutingRevision(),  // TFS-2506384: Changed from getMrpRouteRev()
                    manufacturingPlan.getAlternate(),
                    null,
                    "A",
                    businessUnitList,
                    manufacturingPlan.getRouteNumber());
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
        EnumTypes.FIND_FORM_USE_CASE useCase = req.getUseCase() != null ? EnumTypes.FIND_FORM_USE_CASE.from(req.getUseCase()) : null;
        boolean fetchLatestRevision = decideWhetherToFetchLatestRevision(useCase);
        boolean ignoreFirstPlanRevisionForCm = useCase != null && useCase == EnumTypes.FIND_FORM_USE_CASE.CM_TYPE_SELECT;
        List<GManufacturingPlan> mfgPlanList = manufacturingPlanDAO.getManufacturingPlans(req.getPlanNumber(), req.getPlanRevision(), req.getPartNumber(), req.getPartRevision(), req.getMrbRevision(),
                req.getAlternate(), req.getPlanningApprovalType(), req.getrStatus(), businessUnitList,  req.getPlanApprovalStatus(), fetchLatestRevision, ignoreFirstPlanRevisionForCm, null);
        response.setManufacturingPlanList(mfgPlanList);
        return response;
    }
    
    private boolean decideWhetherToFetchLatestRevision(EnumTypes.FIND_FORM_USE_CASE useCase) {
        //Currently, only cmTypeSelect demands for latest revision, conditions need to be updated if any other use case demands the same
        return useCase != null && useCase == EnumTypes.FIND_FORM_USE_CASE.CM_TYPE_SELECT;
    }
    
    public ManufacturingPlanQueryListResponseDTO getManufacturingPlanQueryList(QueryRequestDTO request) throws Throwable {
        ManufacturingPlanQueryListResponseDTO response = new ManufacturingPlanQueryListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());

        if (!qOptions.getSpecialRequests().isEmpty()) {
            utilService.specialHandling(qOptions);
        }
        GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
        int max = (int) setup.getMaxRecordCount();
        int maxplus = 0;
        if (max > 0) {
            maxplus = max + 1;
        }

        List<ManufacturingPlanDTO> manufacturinPlanList = manufacturingPlanDAO.getManufacturingPlanQueryList(qOptions, request.getrStatus(), userInfo.getBusinessUnit(), businessUnitList, request.getRadioChoice(), maxplus);
        if (manufacturinPlanList != null && max > 0 && manufacturinPlanList.size() > max) {
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
            manufacturinPlanList.subList(max, manufacturinPlanList.size()).clear();
        }
        response.setManufacturingPlanList(manufacturinPlanList);
        return response;
    }

    public ManufacturingPlanResponseDTO getManufacturingPlan(ManufacturingPlanRequestDTO request) throws Throwable {
        ManufacturingPlanResponseDTO response = new ManufacturingPlanResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GManufacturingPlan gManufacturingPlan = manufacturingPlanDAO.getManufacturingPlan(request.getPlanNumber(), request.getPlanRevision(), businessUnitList, null);
        response.setgManufacturingPlan(gManufacturingPlan);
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
                        routeCodeToInactive.getRoutingRevision(),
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
            
            deleteDmWhereUsedFromInstructions(specificInstructionToDelete);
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

            SFEFindWorkOrderRequestDTO workOrderDTORequest = getFindRequestDTOForApplyingPlanToWorkOrder(request.getManufacturingPlan());
            List<String> workOrders = shopFloorService.findWorkOrderList(workOrderDTORequest).getList()
                    .stream().map(SFEWorkOrderDTO::getWorkOrder).collect(Collectors.toList());
            if(workOrders != null && workOrders.size() > 0) {
                updateWorkOrderWithRouting(request.getManufacturingPlan(), workOrders, request.getBusinessUnit());
                response.setWorkOrderList(workOrders);
            }
        }
        
        return response;
    }
    
    public ApplyPriorManufacturingPlanResponseDTO applyPriorReleasedManufacturingPlan(ApplyPriorManufacturingPlanRequestDTO request) throws Throwable {
        logger.info("applyPriorReleasedManufacturingPlan - START - Plan: " + request.getManufacturingPlan().getPlanNumber() + " Rev: " + request.getManufacturingPlan().getPlanRevision());
        ApplyPriorManufacturingPlanResponseDTO response = new ApplyPriorManufacturingPlanResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        GManufacturingPlan currentPlan = request.getManufacturingPlan();
        GManufacturingPlan priorPlan = manufacturingPlanDAO.getManufacturingPlan(currentPlan.getPlanNumber(),
                currentPlan.getPlanRevision() - 1,
                businessUnitList,
                "APPROVED");

        logger.info("applyPriorReleasedManufacturingPlan - Prior plan found: " + (priorPlan != null));

        if(priorPlan != null) {
            List<GWorkOrders> workOrders = workOrderDAO.getWorkOrders(request.getWorkOrders(), "A", businessUnitList);

            GRouteCode priorPlanRouteCode = gRouteCodeDAO.getLatestRouteCodeByManufacturingPlan(
                    priorPlan.getPlanNumber(),
                    priorPlan.getPlanRevision(),
                    businessUnitList, "A");

            logger.info("applyPriorReleasedManufacturingPlan - Work Orders found: " + (workOrders != null ? workOrders.size() : 0));
            logger.info("applyPriorReleasedManufacturingPlan - Prior Route Code found: " + (priorPlanRouteCode != null));

            if(workOrders != null && workOrders.size() > 0 && priorPlanRouteCode != null) {
                Date now = dateUtils.getCurrentUTCDate();
                List<Object> objectsToSaveOrUpdate = new ArrayList();
                logger.info("applyPriorReleasedManufacturingPlan - Starting to copy operation steps");
                List<GRouteOperationSteps> priorRouteSteps = gRouteCodeDAO.getRouteOperationDetail(
                        priorPlanRouteCode.getRouteCode(),
                        priorPlanRouteCode.getAuditTrailRevision(),
                        priorPlanRouteCode.getRoutingSequenceId(),
                        businessUnitList,
                        priorPlanRouteCode.getRouteNumber(),
                        priorPlanRouteCode.getPlanNumber(),
                        priorPlanRouteCode.getPlanRevision(),
                        priorPlanRouteCode.getRoutingRevision(),
                        priorPlanRouteCode.getAlternate());

                // Get specific instructions from prior plan
                SnSetupDTO snSetup = snSetUpDAO.getSnSetup(request.getBusinessUnit());
                if(snSetup == null) {
                    throw new IllegalStateException("SN Setup not found for business unit: " + request.getBusinessUnit());
                }
                List<SnSpecInstructions> priorPlanSpecInstructions = manufacturingPlanDAO.getSpecificInstructiosForPlan(
                        priorPlan.getPlanNumber(),
                        priorPlan.getPlanRevision(),
                        businessUnitList,
                        true,
                        snSetup.getSubstWorkOrder());

                for(GWorkOrders workOrder : workOrders) {

                    Map<String, Long> opStepToGroupIdMap = new HashMap<>();
                    populateOpStepToGroupIdMapFromWo(workOrder, opStepToGroupIdMap);

                    // Increment route revision and work order revision to avoid duplicate key conflicts
                    workOrder.setAuditTrailRevision(workOrder.getAuditTrailRevision() + 1);
                    workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision() + 1);

                    workOrder.setTemplateRouteCodeUsed(priorPlanRouteCode.getRouteCode());
                    workOrder.setTemplateRouteRevUsed(priorPlanRouteCode.getAuditTrailRevision());
                    workOrder.setTemplateRouteNumberUsed(priorPlanRouteCode.getRouteNumber());

                    //WR-2019-MFG-PLAN-0022.32
                    //TODO: Need to get confirmation from badri for From Host
                    workOrder.setHostLastImportDate(priorPlanRouteCode.getHostLastImportDate());
                    workOrder.setHostMrpType(priorPlanRouteCode.getHostMrpType());
                    workOrder.setHostOrganization(priorPlanRouteCode.getHostOrganization());
                    //TODO:From Host

                    workOrder.setRoutingRevision(priorPlanRouteCode.getRoutingRevision());  // TFS-2506375
                    workOrder.setRouteReleased(priorPlanRouteCode.getRouteReleased());
                    workOrder.setRouteType(priorPlanRouteCode.getRouteType());
                    workOrder.setWhoModifiedRouting(userInfo.getLoginId());
                    workOrder.setDateModifiedRouting(now);
                    workOrder.setPlanNumber(priorPlan.getPlanNumber());
                    workOrder.setPlanRevision(priorPlan.getPlanRevision());

                    objectsToSaveOrUpdate.add(workOrder);

                    // Create map for copying specific instructions: key = operationCode + stepOrder + stepOrderSub
                    Map<String, List<SnSpecInstructions>> stepToSpecInstMap = new HashMap<>();
                    if(priorPlanSpecInstructions != null && !priorPlanSpecInstructions.isEmpty()) {
                        for(SnSpecInstructions specInst : priorPlanSpecInstructions) {
                            String stepKey = specInst.getOperationCode() + "_" + specInst.getStepOrder() + "_" + specInst.getStepOrderSub();
                            if(!stepToSpecInstMap.containsKey(stepKey)) {
                                stepToSpecInstMap.put(stepKey, new ArrayList<>());
                            }
                            stepToSpecInstMap.get(stepKey).add(specInst);
                        }
                    }

                    // TODO: Specific instructions and data segments copying commented out temporarily
                    // due to sequence generation issues. Need to investigate proper approach.
                    // List<SnSpecInstructions> specificInstructionsToSave = new ArrayList<>();
                    // List<SnSpecInstructions> priorSpecInstructionsList = new ArrayList<>();

                    for(GRouteOperationSteps operationStep : priorRouteSteps) {
                        GWorkOrderOperationSteps workOrderOperationSteps = new GWorkOrderOperationSteps();
                        BeanUtils.copyProperties(operationStep, workOrderOperationSteps);
                        workOrderOperationSteps.setWhoModifiedStep(userInfo.getLoginId());
                        workOrderOperationSteps.setDateModifiedStep(now);

                        // Not Nullable fields
                        ZNextId zNextIdStepSN = workOrderOperationStepsDAO.getNext("G_WORK_ORDER_OPERATION_STEPS", workOrderOperationSteps.getBusinessUnit(), "STEP_SN");
                        workOrderOperationSteps.setStepSn(zNextIdStepSN.getNextId());

                        setStepGroupId(workOrderOperationSteps, opStepToGroupIdMap);

                        workOrderOperationSteps.setWorkOrder(workOrder.getWorkOrder());
                        workOrderOperationSteps.setBusinessUnit(workOrder.getBusinessUnit());
                        workOrderOperationSteps.setRStatus("A");
                        workOrderOperationSteps.setGWorkOrderOperStepsPk(0);
                        workOrderOperationSteps.setStepOrderMtsn(0);
                        workOrderOperationSteps.setAuditTrailRevision(workOrder.getAuditTrailRevision());
                        workOrderOperationSteps.setStepOrderAttachmentGrp(0);
                        if ("Y".equals(workOrderOperationSteps.getAltOperation())) {
                            workOrderOperationSteps.setOperationStatus("A");
                        } else {
                            workOrderOperationSteps.setOperationStatus("W");
                        }
                        workOrderOperationSteps.setPlanApprovalStatus("APPROVED");
                        workOrderSerive.decideStepPlanNumberWhileAddingWoOpStep(workOrderOperationSteps);
                        workOrderOperationSteps.setMfgPercentageCmplt(0L);
                        workOrderOperationSteps.setStepQty(workOrder.getOrderQty());
                        objectsToSaveOrUpdate.add(workOrderOperationSteps);

                        // TODO: Specific instructions copying temporarily disabled - see note above
                        /*
                        String stepKey = operationStep.getOperationCode() + "_" + operationStep.getStepOrder() + "_" + operationStep.getStepOrderSub();
                        List<SnSpecInstructions> specificInstructionsForStep = stepToSpecInstMap.get(stepKey);
                        if(specificInstructionsForStep != null && !specificInstructionsForStep.isEmpty()) {
                            for(SnSpecInstructions priorSpecInst : specificInstructionsForStep) {
                                ...
                            }
                        }
                        */
                    }

                    // TODO: Data segments copying temporarily disabled - see note above
                    // Specific instructions and data segments need proper sequence number generation
                    // This requires further investigation into the Z_NEXT_ID setup for SN_SPEC_INSTRUCTIONS
                }
                logger.info("applyPriorReleasedManufacturingPlan - Saving " + objectsToSaveOrUpdate.size() + " objects");
                manufacturingPlanDAO.saveOrUpdateObjects(objectsToSaveOrUpdate);

                // Populate custom data summary for all saved operation steps
                for (Object obj : objectsToSaveOrUpdate) {
                    if (obj instanceof GWorkOrderOperationSteps) {
                        shopFloorService.populateCustomDataSummaryForOperationStep((GWorkOrderOperationSteps) obj);
                    }
                }
                logger.info("applyPriorReleasedManufacturingPlan - Save completed successfully");
                response.setMessage("Prior released manufacturing plan applied successfully");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            } else {
                response.setMessage("No active work orders found or prior plan route code not available");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        } else {
            response.setMessage("Prior approved manufacturing plan not found");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        logger.info("applyPriorReleasedManufacturingPlan - END");
        return response;
    }
    
    public GetSpecificInstructiosForPlanResponseDTO getSpecificInstructiosForPlan(GetSpecificInstructiosForPlanRequestDTO request) throws Exception {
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

        List<SnSpecInstructions> copiedInstructionList = new ArrayList<>(snSpecInstructionsList);
        List<SnSpecInstructions> snSpecInstructionsListOfNonPlan = getSnSpecificInstrunctionsOfNonPlan(copiedInstructionList, request.getPlanNumber(), request.getPlanRevision(), snSetup.getSubstWorkOrder(), businessUnitList, false, null);

        snSpecInstructionsList.addAll(snSpecInstructionsListOfNonPlan);
        response.setSpecificInstructionList(snSpecInstructionsList);
        return response;
    }

    public AddOperationCodeToPlanResponseDTO addOperationCodeToPlan(AddOperationCodeToPlanRequestDTO request) throws SQLException {
        AddOperationCodeToPlanResponseDTO response = new AddOperationCodeToPlanResponseDTO();
        Date dateModified = dateUtils.getCurrentUTCDate();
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
        operation = operationDAO.cloneOperationCodeForPlan(operation, businessUnitList, planNumber, planRevision, userInfo.getLoginId(), true, saveObjectList, captureList, userInfo.getBusinessUnit());
        if(operation != null) {
            List<GOperation> existingList = operationDAO.getOperationCodeListByPlanNumber(businessUnitList, planNumber, planRevision, operation.getOperationCode());
            if(existingList != null && existingList.size() > 0) {
                response.setMessage("OPERATION_ALREADY_EXISTS_FOR_PLAN");
                return response;
            }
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
        gManufacturingPlan.setDateModified(dateUtils.getCurrentUTCDate());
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
                        priorPlanRouteCode.getAuditTrailRevision(),  // TFS-2506384: Changed from getRouteRev()
                        priorPlanRouteCode.getRoutingSequenceId(),
                        businessUnitList,
                        priorPlanRouteCode.getRouteNumber(),
                        priorPlanRouteCode.getPlanNumber(),
                        priorPlanRouteCode.getPlanRevision(),
                        priorPlanRouteCode.getRoutingRevision(),  // TFS-2506384: Changed from getMrpRouteRev()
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
        List<String> businessUnitListWithoutChildParent = new ArrayList<>();
        businessUnitListWithoutChildParent.add(request.getBusinessUnit());
        GManufacturingPlan gManufacturingPlan = manufacturingPlanDAO.getManufacturingPlan(request.getPlanNumber(), request.getPlanRevision(), businessUnitListWithoutChildParent, null);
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
        boolean isTransactionCompleted = false;
        String planItemType="";
        String transactingLoginId = (req.getValidatedApproverLoginId() != null && !req.getValidatedApproverLoginId().isEmpty())
            ? req.getValidatedApproverLoginId()
            : userInfo.getLoginId();
        for (GPlanAppr approval : approvalList) {
            approval.setPlanNumber(req.getPlanNumber());
            approval.setPlanRevision(req.getPlanRevision());
            if("PLAN HEADER".equals(approval.getPlanItem())) {
                planItemType = "PLAN HEADER";
            } else if("WORK ORDER".equals(approval.getPlanItem())) {
                planItemType = "WORK ORDER";
            }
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
                    approval.setTransactedBy(transactingLoginId);
                    approval.setTransactionCompleted(dateUtils.getCurrentUTCDate());
                    approval.setPlanApprovalStatus(req.getPlanApprovalStatus());
                    saveObjectList.add(approval);
                    isTransactionCompleted = true;
                    break;
                case "N/A":
                    approval.setTransactedBy(transactingLoginId);
                    approval.setTransactionCompleted(dateUtils.getCurrentUTCDate());
                    approval.setPlanApprovalStatus(req.getPlanApprovalStatus());
                    saveObjectList.add(approval);
                    isTransactionCompleted = true;
                    break;
                case "REJ":
                    GPlanAppr newApproval = new GPlanAppr();
                    BeanUtils.copyProperties(approval, newApproval, "gPlanApprPk","transactionCompleted","transactedBy");
                    approval.setTransactedBy(transactingLoginId);
                    approval.setTransactionCompleted(dateUtils.getCurrentUTCDate());
                    approval.setPlanApprovalStatus(req.getPlanApprovalStatus());
                    saveObjectList.add(approval);
                    newApproval.setgPlanApprPk(0);
                    newApproval.setPlanApprovalStatus(null);
                    saveObjectList.add(newApproval);
                    isTransactionCompleted = true;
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
                    Long maxAsmtOrder = 0L;
                    for (GPlanAppr existedApp : existedList) {
                        if (existedApp.getApprovedBy().equals(approval.getApprovedBy())) {
                            if("workInstruction".equals(req.getScreenName()) && existedApp.getRevision().equals(approval.getRevision())) {
                                isDuplicate = true;
                                break;
                            }
                           else if("workInstruction".equals(req.getScreenName()) == false) {
                               isDuplicate = true;
                               break;
                            }
                        }

                        if(!isNull(existedApp.getAsmntOrder()) && existedApp.getRevision().equals(approval.getRevision())) {
                            maxAsmtOrder = Math.max(maxAsmtOrder, existedApp.getAsmntOrder());
                        }
                    }
                    if (!isDuplicate) {
                        approval.setgPlanApprPk(0);
                        approval.setAsmntOrder(maxAsmtOrder+1);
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
            
            manufacturingPlanDAO.saveUpdatePlanApprovals(saveObjectList, items, businessUnitList, dateUtils.getCurrentUTCDate(), userInfo.getLoginId(), req.getWorkOrder());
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
                if("workInstruction".equals(req.getScreenName())) {
                    manufacturingPlanDAO.saveOrUpdateObjects(newApprovalList);
                } else {
                    sortPlanApprovals(sortReqDto);
                }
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
                if ("APPROVED".equals(parentWorkOrder.getPlanApprovalStatus()) && "workInstruction".equals(req.getScreenName())) {
                    increaseAndDecreaseWorkOrderCallBoardCount(parentWorkOrder);
                }
            }
            //send email notification to the plan approval groups
            if("PLAN HEADER".equals(planItemType) && isTransactionCompleted) {
                writeEmailRecordForMfgPlan(req.getPlanNumber(), req.getBusinessUnit(), false);
            } else if("WORK ORDER".equals(planItemType) && isTransactionCompleted) {
                writeEmailRecordForWorkOrder(req.getWorkOrder(), req.getBusinessUnit(), false);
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

    private SFEFindWorkOrderRequestDTO getFindRequestDTOForApplyingPlanToWorkOrder(GManufacturingPlan plan) {
        SFEFindWorkOrderRequestDTO findWorkOrderReqDto = new SFEFindWorkOrderRequestDTO();
        findWorkOrderReqDto.setPartNumber(plan.getPartNumber());
        findWorkOrderReqDto.setPartRevision(plan.getPartRevision());
        findWorkOrderReqDto.setAlternate(plan.getAlternate());
        findWorkOrderReqDto.setCheckAlternate(true);
        findWorkOrderReqDto.setRoutingRevision(plan.getRoutingRevision());  // TFS-2506375
        findWorkOrderReqDto.setRouteNumber(plan.getRouteNumber());
        findWorkOrderReqDto.setCheckMrpRouteRev(true);
        findWorkOrderReqDto.setExcludeWorkOrderOpSteps(true);
        return findWorkOrderReqDto;
    }

    private List<String> applyPlanRoutingToWorkOrders(Long planNumber, Long planRevision, List<String> businessUnitList, boolean increment) throws SQLException {
        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(planNumber, planRevision, businessUnitList, null);
        SFEFindWorkOrderRequestDTO findWorkOrderReqDto = getFindRequestDTOForApplyingPlanToWorkOrder(plan);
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
                    priorPlanRouteCode.getAuditTrailRevision(),  // TFS-2506384: Changed from getRouteRev()
                    priorPlanRouteCode.getRoutingSequenceId(),
                    businessUnitList,
                    priorPlanRouteCode.getRouteNumber(),
                    priorPlanRouteCode.getPlanNumber(),
                    priorPlanRouteCode.getPlanRevision(),
                    priorPlanRouteCode.getRoutingRevision(),  // TFS-2506384: Changed from getMrpRouteRev()
                    priorPlanRouteCode.getAlternate());

            for (GWorkOrders workOrder : workOrders) {

                Map<String, Long> opStepToGroupIdMap = new HashMap<>();
                populateOpStepToGroupIdMapFromWo(workOrder, opStepToGroupIdMap);

                workOrder.setTemplateRouteCodeUsed(priorPlanRouteCode.getRouteCode());
                workOrder.setTemplateRouteRevUsed(priorPlanRouteCode.getAuditTrailRevision());  // TFS-2506384: Changed from getRouteRev()
                workOrder.setTemplateRouteNumberUsed(priorPlanRouteCode.getRouteNumber());
                workOrder.setPlanNumber(planNumber == null ? 0 : planNumber.longValue());
                workOrder.setPlanRevision(planRevision == null ? 0 : planRevision.longValue());
                workOrder.setAlternate(plan.getAlternate());
                workOrder.setPlanApprovalStatus("APPROVED");
                workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision() + (increment ? 1 : 0));
                workOrder.setAuditTrailRevision(!isNull(workOrder.getAuditTrailRevision()) ? (workOrder.getAuditTrailRevision() + (increment ? 1L : 0L)) : 1L);

                workOrder.setHostLastImportDate(priorPlanRouteCode.getHostLastImportDate());
                workOrder.setHostMrpType(priorPlanRouteCode.getHostMrpType());
                workOrder.setHostOrganization(priorPlanRouteCode.getHostOrganization());

                workOrder.setRoutingRevision(priorPlanRouteCode.getRoutingRevision());  // TFS-2506384: Changed from getMrpRouteRev()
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
                    workOrderOperationSteps.setDateModifiedStep(dateUtils.getCurrentUTCDate());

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
                    workOrderOperationSteps.setAuditTrailRevision(workOrder.getAuditTrailRevision());
                    workOrderOperationSteps.setPlanApprovalStatus("APPROVED");
                    workOrderSerive.decideStepPlanNumberWhileAddingWoOpStep(workOrderOperationSteps);
                    workOrderOperationSteps.setMfgPercentageCmplt(0L);
                    workOrderOperationSteps.setStepQty(workOrder.getOrderQty());
                    objectsToSaveOrUpdate.add(workOrderOperationSteps);
                }
            }

            manufacturingPlanDAO.saveOrUpdateObjects(objectsToSaveOrUpdate);

            // Populate custom data summary for all saved operation steps
            for (Object obj : objectsToSaveOrUpdate) {
                if (obj instanceof GWorkOrderOperationSteps) {
                    shopFloorService.populateCustomDataSummaryForOperationStep((GWorkOrderOperationSteps) obj);
                }
            }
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

    public SavePlanApprovalCommentsRequestDTO saveUpdateApprovalComments(SavePlanApprovalCommentsRequestDTO request) throws Exception {
        SavePlanApprovalCommentsRequestDTO response = new SavePlanApprovalCommentsRequestDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        if( ("OPERATION CODE").equals(request.getPlanItem()) && request.getgOperation() != null){
            GOperation gOperation = request.getgOperation();
            
            gOperation.setApprovalMtsn(memoService.saveMemo("G", request.getBusinessUnit(), request.getApprovalDescription(), 0L));
            gOperation.setRevision(gOperation.getRevision() + 1);
            gOperation.setWhoModified(userInfo.getLoginId());
            gOperation.setDateModified(dateUtils.getCurrentUTCDate());
            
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
            newInstruction.setDateModified(dateUtils.getCurrentUTCDate());
            newInstruction.setRStatus("A");
            newInstruction.setSpecInstRev(newInstruction.getSpecInstRev() + 1);
            newInstruction.setApprovalMtsn(memoService.saveMemo("SN", request.getBusinessUnit(), request.getApprovalDescription(), 0L));
            
            GManufacturingChangeRecord changeEvent = shopFloorService.updateChangeEventForSpecInstruction(newInstruction);
            snSpecInstDAO.saveOrUpdateSnSpecInstruction(oldInstruction, newInstruction, changeEvent);
            response.setSnSpecInstructions(snSpecInstDAO.getSpecificInstructionDetails(newInstruction.getSpecInstSn(), newInstruction.getBusinessUnit(), null));
            
        } else if( ("ROUTING").equals(request.getPlanItem()) && request.getgRouteCode() != null){
            GRouteCode routeCode = request.getgRouteCode();
            routeCode.setWhoModified(userInfo.getLoginId());
            routeCode.setDateModified(dateUtils.getCurrentUTCDate());
            routeCode.setApprovalMtsn(memoService.saveMemo("G", request.getBusinessUnit(), request.getApprovalDescription(), 0L));
            manufacturingPlanDAO.saveOrUpdate(routeCode);
            response.setgRouteCode(gRouteCodeDAO.getRouteCodeByManufacturingPlan(routeCode.getPlanNumber(), routeCode.getPlanRevision(), businessUnitList));
        
        }  else if ("PLAN HEADER".equals(request.getPlanItem()) && request.getgManufacturingPlan() != null){
            GManufacturingPlan plan = request.getgManufacturingPlan();
            plan.setWhoModified(userInfo.getLoginId());
            plan.setDateModified(dateUtils.getCurrentUTCDate());
            plan.setAuditRevision(plan.getAuditRevision() + 1);
            plan.setApprovalMtsn(memoService.saveMemo("G", request.getBusinessUnit(), request.getApprovalDescription(), 0L));
            
            GManufacturingPlanAudit hist = new GManufacturingPlanAudit();
            BeanUtils.copyProperties(plan, hist);
            List<Object> objectsToSave = new ArrayList<>();
            objectsToSave.add(plan);
            objectsToSave.add(hist);
            manufacturingPlanDAO.saveOrUpdateObjects(objectsToSave);
            response.setgManufacturingPlan(plan);
        } else if ("WORK ORDER".equals(request.getPlanItem()) && !isNull(request.getgWorkOrder())) {
            GWorkOrders workOrder = workOrderDAO.getGWorkOrder(request.getgWorkOrder().getWorkOrder(), request.getgWorkOrder().getBusinessUnit());
            workOrder.setWhoModifiedRouting(userInfo.getLoginId());
            workOrder.setDateModifiedRouting(dateUtils.getCurrentUTCDate());
            workOrder.setWorkOrderRevision(workOrder.getWorkOrderRevision() + 1);
            workOrder.setApprovalMtsn(memoService.saveMemo("G", request.getBusinessUnit(), request.getApprovalDescription(), workOrder.getApprovalMtsn()));
            workOrder.setAttachGrpAppr(request.getgWorkOrder().getAttachGrpAppr());
            workOrderDAO.saveGWorkOrders(workOrder);
            BeanUtils.copyProperties(workOrder, request.getgWorkOrder());
            response.setgWorkOrder(request.getgWorkOrder());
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
        Session session = sessionFactory.openSession();
        try {
            
            tx = session.beginTransaction(); 
            tx.setTimeout(3000); 

            
            //Transaction is here
             String rivision = null;
             SnSpecInstructions snSpecInstructionsResponse = null; // Fix for TFS 2467783: Declare outside switch for scope access
             if (request.planItem != null) {
                 GManufacturingChangeRecord changeRecord = null;
                 switch (request.planItem) {
                     case "ROUTING":
                         GRouteCode gRouteCodeResponse = manufacturingPlanDAO.UpdateGRouteCode(request.planNumber,
                                 request.planRevision,
                                 request.businessUnit,
                                 userInfo.getLoginId(),
                                 session);
                         rivision = String.valueOf(gRouteCodeResponse.getAuditTrailRevision());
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
                        snSpecInstructionsResponse = manufacturingPlanDAO.UpdateGInstruction(request.specInstSn,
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
                         // Fix for TFS 2467783: Copy data segments from old revision (source) to new revision (destination)
                        updateSnInstructionsDataSegments(snSpecInstructionsResponse, oldSpecInstruction);
                        logger.info("TFS2467783_DEBUG: Direct approval - updateSnInstructionsDataSegments completed successfully");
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
                                gWorkOrderResponse.getAuditTrailRevision(),
                                 true);
                         if(gWorkOrderOperationStepses != null && gWorkOrderOperationStepses.size() > 0){
                            gWorkOrderOperationStepses = gWorkOrderOperationStepses.stream()
                                    .filter(element -> "NEW".equals(element.getPlanApprovalStatus()))
                                    .collect(Collectors.toList());

                            if(gWorkOrderOperationStepses != null && gWorkOrderOperationStepses.size() > 0){
                                gWorkOrderOperationStepses.forEach(element -> {
                                        element.setPlanApprovalStatus("WAITING");
                                        element.setAuditTrailRevision(gWorkOrderResponse.getAuditTrailRevision());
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
//            gPlanAppr.setTransactionCompleted(dateUtils.getCurrentUTCDate());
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
                    manufacturingPlanDAO.processToApproved(gPlanApprov, session, dateUtils.getCurrentUTCDate(), userInfo.getLoginId(), businessUnitList, response.getgWorkOrderResponse().getWorkOrder());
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
                    manufacturingPlanDAO.processToApproved(gPlanApprov, session, dateUtils.getCurrentUTCDate(), userInfo.getLoginId(), businessUnitList, null);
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
                    SnSpecInstructions snInstruction = snSpecInstDAO.getSpecificInstructionDetails(request.getSpecInstSn(), request.getBusinessUnit(), session);
                    response.setSnSpecInstructionsResponse(snInstruction);

                    // Fix for TFS 2467783: Migrate data segments to final APPROVED revision
                    if (snSpecInstructionsResponse != null) {
                        updateSnInstructionsDataSegments(snInstruction, snSpecInstructionsResponse);
                        logger.info("TFS2467783_DEBUG: Final APPROVED - updateSnInstructionsDataSegments completed successfully");
                    }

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
                //obj.setTransactionCompleted(dateUtils.getCurrentUTCDate());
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
            
        } finally {
            if (session != null) {
                session.close();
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
        if(!"workInstruction".equals(request.getScreenName()) ) {
            sortPlanApprovals(sortReqDto);
        } else {
            manufacturingPlanDAO.saveOrUpdateObjects(newApprovalList);
        }
        if("WORK ORDER".equals(request.getPlanItem())) {
            writeEmailRecordForWorkOrder(request.itemValue, request.getBusinessUnit(), true);
        }
        return response;
    }

    public WorkInstChangeEventResponseDTO cancelChangeEvent(CancelChangeEventRequestDTO request) throws Exception {
        WorkInstChangeEventResponseDTO response = new WorkInstChangeEventResponseDTO();
        List<GWorkOrders> approvedWorkOrders = new ArrayList<>();

        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {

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
                            long auditTrailRevision = gWorkOrders.getAuditTrailRevision();
                            Long newRouteRev = workOrderDAO.getMaxGWoOpStepsRouteRev(session, request.getItemValue(), gWorkOrders.getBusinessUnit());
                            if(isNull(newRouteRev) || newRouteRev < auditTrailRevision) {
                                newRouteRev = auditTrailRevision;
                            }
                            newRouteRev++;
                            gWorkOrders.setAuditTrailRevision(newRouteRev);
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
                            Date now  = dateUtils.getCurrentUTCDate();
                            List<GWorkOrders> childWOList = workOrderDAO.getChildWorkOrders(session,
                                    gWorkOrders.getWorkOrder(),
                                    gWorkOrders.getBusinessUnit());

                            for (GWorkOrders childWO : childWOList) {
                                childWO.setChangeEventParentWorkOrder(null);
                                childWO.setChangeEventNum(childWO.getChangeEventNum() - 1);
                                childWO.setPlanApprovalStatus("APPROVED");
                                childWO.setHoldStepOrder(null);
                                childWO.setHoldStepOrderSub(null);
                                childWO.setAuditTrailRevision(childWO.getAuditTrailRevision() + 1);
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
                            deleteDmWhereUsedFromInstructions(instructionList);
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
                                    if(found.getAuditTrailRevision() < record.getAuditTrailRevision()) {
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
        } finally {
            if (session != null) {
                session.close();
            }
        }
        response.setApprovedWorkOrders(approvedWorkOrders);

        return response;
    }

    public BaseDTO cancelPlanApproval(CancelPlanApprovalRequestDTO request) throws Throwable {
        BaseDTO response = new UpdateReadyForApprovalStatusResponseDTO();

        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {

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

                            Map<SnSpecInstructions,SnSpecInstructions> instructionsMap = manufacturingPlanDAO.cancelGInstruction(request.getPlanNumber(),
                                    request.getPlanRevision(),
                                    request.getBusinessUnit(),
                                    userInfo.getLoginId(),
                                    session);
                            for (Map.Entry<SnSpecInstructions,SnSpecInstructions> entry : instructionsMap.entrySet()) {
                                updateSnInstructionsDataSegments(entry.getValue(), entry.getKey());
                            }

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
                                    utilService.getCurrentLoginId(),
                                    businessUnitList,
                                    session);

                            manufacturingPlanDAO.updateChildWorkOrdersApprovalStatus(
                                    session,
                                    request.getPlanItem(),
                                    "NEW",
                                    request.getgPlanningApprovalType(),
                                    request.getBusinessUnit(),
                                    utilService.getCurrentLoginId());
                            if(isNullorEmpty(request.getRevisionForCancelApproval())) {
                                manufacturingPlanDAO.deleteGWorkOrdersPlanApprs(request.getItemValue(), request.getBusinessUnit(), session);
                            } else {
                                manufacturingPlanDAO.deleteGWorkOrdersPlanApprs(request.getItemValue(), request.getBusinessUnit(), request.getRevisionForCancelApproval(), session);
                            }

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
        } finally {
            if (session != null) {
                session.close();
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
        GOperation operation = operationCodeService.getPlanSpecificOperation(
                    request.getOperationCode(),
                    request.getPlanNumber(),
                    request.getPlanRevision(),
                    businessUnitList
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
    
    public ManufacturingPlanQueryListResponseDTO getManufacturingPlanForDashBoard(MfgPlanforDashboardRequestDTO request) {
        ManufacturingPlanQueryListResponseDTO response = new ManufacturingPlanQueryListResponseDTO();
        List<String> allowedApprovalGroupsList = getApprovalGroupsBySecurityGroup(userInfo.getLoginId(), userInfo.getBusinessUnit());
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(userInfo.getBusinessUnit());
        response.setManufacturingPlanList(manufacturingPlanDAO.getManufacturingPlanForDashBoard(request.getRespForAppr(), userInfo.getBusinessUnit(), businessUnitList));
        return response;
    }

    public List<GRouteOperationSteps> getRouteOperationsStepsForPlan(Long planNumber, Long planRevision, List<String> businessUnitList) {
        List<GRouteOperationSteps> gRouteOpSteps = new ArrayList<>();
        GRouteCode routeCode = gRouteCodeDAO.getRouteCodeByManufacturingPlan(planNumber, planRevision, businessUnitList);
        if(!isNull(routeCode)){
            gRouteOpSteps = gRouteCodeDAO.getRouteOperationDetail(
                    routeCode.getRouteCode(),
                    routeCode.getAuditTrailRevision(),
                    routeCode.getRoutingSequenceId(),
                    businessUnitList,
                    routeCode.getRouteNumber(),
                    routeCode.getPlanNumber(),
                    routeCode.getPlanRevision(),
                    routeCode.getRoutingRevision(),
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
            
            String associatedCmValidationMessage = validateManufacturingPlanForAssociatedCompletedCm(gManufactoringPlanResponse, businessUnitList);
            if(associatedCmValidationMessage != null) {
                session.close();
                response.setMessage(associatedCmValidationMessage);
                return response;
            }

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
            gPlanAppr.setTransactionCompleted(dateUtils.getCurrentUTCDate());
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
                
                manufacturingPlanDAO.processToApproved(gPlanApprov, session, dateUtils.getCurrentUTCDate(), userInfo.getLoginId(), businessUnitList, null);
                responsePlanAppr.setPlanApprovalStatus("APPROVED");
                responsePlanAppr.setItemValue(request.itemValue);
                responsePlanAppr.setPlanNumber(request.planNumber);
                responsePlanAppr.setPlanRevision(request.planRevision);
                responsePlanAppr.setBusinessUnit(request.businessUnit);
                responsePlanAppr.setSpecInstSn(request.specInstSn);
            } else {
                gManufactoringPlanResponse.setPlanApprovalStatus("WAITING");
                gManufactoringPlanResponse.setDateModified(dateUtils.getCurrentUTCDate());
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
                //obj.setTransactionCompleted(dateUtils.getCurrentUTCDate());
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
        //send email notification to the plan approval groups
        writeEmailRecordForMfgPlan(request.planNumber, request.getBusinessUnit(), true);
        return response;
    }

    private void writeEmailRecordForMfgPlan(long planNumber, String businessUnit, boolean processToWaiting) throws Exception {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
        ManufacturingPlanDTO manufacturingPlanDTO
                = manufacturingPlanDAO.getLatestManufacturingPlan(
                planNumber,
                businessUnit,
                businessUnitList);
        if (!"WAITING".equals(manufacturingPlanDTO.getPlanApprovalStatus())) {
            return;
        }
        GPlanningApprovalType planningApprovalType =
                gPlanningApprovalTypeDAO.getGPlanningApprovalType(manufacturingPlanDTO.getPlanningApprovalType(), businessUnitList);
        if ("F".equals(planningApprovalType.getSendEmailAtStatusWaiting())) {
            return;
        }
        List<GPlanAppr> gPlanApprovalList = manufacturingPlanDAO.getGPlanApprovalList("",
                manufacturingPlanDTO.getPlanNumber(),
                manufacturingPlanDTO.getPlanRevision(),
                businessUnitList,
                false,
                manufacturingPlanDTO.getPartNumber(),
                0l);

        if (gPlanApprovalList.isEmpty()) {
            return;
        }

        HashMap<String, Boolean> transactionCompletionMap = getApprGrpTransactionMap(gPlanApprovalList);

        if (processToWaiting && "T".equals(planningApprovalType.getActivateParallelEmail())) {
            for (Map.Entry<String, Boolean> apprGrpSet : transactionCompletionMap.entrySet()) {
                notificationTemplateService.writeEmailRecordForMfgPlan(manufacturingPlanDTO, planningApprovalType.getMfgPlanNotiTemplt(), apprGrpSet.getKey(), true);
            }
        } else if("F".equals(planningApprovalType.getActivateParallelEmail())){
            String apprGrp = getNextOpenApprovalGroup(transactionCompletionMap);
            notificationTemplateService.writeEmailRecordForMfgPlan(manufacturingPlanDTO, planningApprovalType.getMfgPlanNotiTemplt(), apprGrp, true);
        }
    }

    private void writeEmailRecordForWorkOrder(String workOrder, String businessUnit, boolean processToWaiting) throws Exception {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);

        GWorkOrders gWorkOrders = workOrderDAO.getGWorkOrder(workOrder, businessUnitList);
        if (!"WAITING".equals(gWorkOrders.getPlanApprovalStatus())) {
            return;
        }
        GPlanningApprovalType planningApprovalType =
                gPlanningApprovalTypeDAO.getGPlanningApprovalType(gWorkOrders.getPlanningApprovalType(), businessUnitList);
        if ("F".equals(planningApprovalType.getSendEmailAtStatusWaiting())) {
            return;
        }
        ManufacturingPlanDTO manufacturingPlanDTO
                = manufacturingPlanDAO.getLatestManufacturingPlan(
                gWorkOrders.getPlanNumber(),
                businessUnit,
                businessUnitList);
        List<GPlanAppr> gPlanApprovalList = manufacturingPlanDAO.getGPlanApprovalList("WORK ORDER",
                gWorkOrders.getPlanNumber(),
                gWorkOrders.getPlanRevision(),
                businessUnitList,
                false,
                gWorkOrders.getWorkOrder(),
                0l);

        if (gPlanApprovalList.isEmpty()) {
            return;
        }
        HashMap<String, Boolean> transactionCompletionMap = getApprGrpTransactionMap(gPlanApprovalList);
        if (processToWaiting && "T".equals(planningApprovalType.getActivateParallelEmail())) {
            for (Map.Entry<String, Boolean> apprGrpSet : transactionCompletionMap.entrySet()) {
                notificationTemplateService.writeEmailRecordForWorkOrder(gWorkOrders, manufacturingPlanDTO, planningApprovalType.getWorkOrderNotiTemplt(), apprGrpSet.getKey(), true);
            }
        } else if("F".equals(planningApprovalType.getActivateParallelEmail())){
            String apprGrp = getNextOpenApprovalGroup(transactionCompletionMap);
            notificationTemplateService.writeEmailRecordForWorkOrder(gWorkOrders, manufacturingPlanDTO, planningApprovalType.getWorkOrderNotiTemplt(), apprGrp, true);
        }
    }


    private HashMap<String, Boolean> getApprGrpTransactionMap(List<GPlanAppr> gPlanApprovalList) {
        HashMap<String, Boolean> transactionCompletionMap = new LinkedHashMap<>();
        for (GPlanAppr appr: gPlanApprovalList) {
            boolean isTransactionCompleted = transactionCompletionMap.getOrDefault(appr.getApprovedBy(), false);
            if (!isTransactionCompleted) {
                transactionCompletionMap.put(appr.getApprovedBy(), appr.getTransactionCompleted() != null);
            }
        }
        return transactionCompletionMap;
    }

    private String getNextOpenApprovalGroup(HashMap<String, Boolean> transactionCompletionMap){
        for (Map.Entry<String, Boolean> apprGrpSet : transactionCompletionMap.entrySet()) {
            if (Boolean.FALSE.equals(apprGrpSet.getValue())) {
                return apprGrpSet.getKey();
            }
        }
        return "";
    }
    
    private String validateManufacturingPlanForAssociatedCompletedCm(GManufacturingPlan mfgPlan, List<String> buList) {
        GPlanningApprovalType planningApprovalType =
                gPlanningApprovalTypeDAO.getGPlanningApprovalType(mfgPlan.getPlanningApprovalType(), buList);
        if("T".equals(planningApprovalType.getRequireCompleteCm()) && mfgPlan.getPlanRevision() > 1) {
            String message = "THE_MANUFACTURING_PLAN_CANNOT_BE_MOVED_TO_APPROVAL_STATUS_WAITING_AT_THIS_TIME_AS_ASSOCIATED_CM_IS_NOT_COMPLETE";
            if(mfgPlan.getCmRecordPk() != null) {
                CmRecord cmRecord = changeManagementDAO.getCmRecordByCmRecordPk(mfgPlan.getCmRecordPk());
                if("CLS".equals(cmRecord.getCmStatus())) {
                    return null;
                }
            }
            return message;
        }
        return null;
    }

    
    public void updateSnInstructionsDataSegments(SnSpecInstructions inst, SnSpecInstructions origInst) throws Throwable{
        EnableCustomDataCaptureRequestDTO dataCapture = new EnableCustomDataCaptureRequestDTO(inst.getSnSpecInstructionsPk(), inst.getSpecInstRev(), "SNS", "specificInstructions", true, inst.getWhoModified(), inst.getBusinessUnit());
        List<ElementSpecificDataDTO> elementSpecData = new ArrayList<>();
        CustomElementGetResponseDTO allElements = customDataCaptureService.getElementsByCustomRecord(new CustomElementGetRequestDTO(origInst.getSnSpecInstructionsPk(), origInst.getSpecInstRev(), origInst.getBusinessUnit(), "SNS", "specificInstructions"));
        boolean hasTimeLapseEventDataSegment = false;
        for(CustomElementDTO element : allElements.getElements()){
            ElementSpecificDataDTO spec = new ElementSpecificDataDTO();
            spec.setElementId(element.getElementId());
            spec.setIsRequired(element.getIsRequired());
            if("recordAsset".equals(element.getElementType())) {
                List<GUiAssetSpecData> assetSpecData = customElementDao.getGUiAssetSpecDataByCustomRecPkAndElementId(allElements.getCustomRecordDetail().getGUiCustomRecordsPk(), element.getElementId(),
                        "specificInstructions");
                spec.setRecordAssetGroupsGrid(assetSpecData);
            } else if ("timeLapseEvent".equals(element.getElementType())) {
                hasTimeLapseEventDataSegment = true;
            }
            elementSpecData.add(spec);
        }
        dataCapture.setElementSpecData(elementSpecData);
        customDataCaptureService.updateRecordsToElementsRelation(dataCapture);

        if (hasTimeLapseEventDataSegment) {
            Map<Long, Long> previousModulePkToUpdatedModulePk = new HashMap<>();
            previousModulePkToUpdatedModulePk.put(origInst.getSnSpecInstructionsPk(), inst.getSnSpecInstructionsPk());

            List<Long> previousModulePks = new ArrayList<>();
            previousModulePks.add(origInst.getSnSpecInstructionsPk());

            customDataCaptureService.copyOperationTimeLapseDataFromPreviousRecToUpdatedRec(previousModulePkToUpdatedModulePk, previousModulePks);
        }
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
                        priorPlanRouteCode.getAuditTrailRevision(),  // TFS-2506384: Changed from getRouteRev()
                        priorPlanRouteCode.getRoutingSequenceId(),
                        businessUnitList,
                        priorPlanRouteCode.getRouteNumber(),
                        priorPlanRouteCode.getPlanNumber(),
                        priorPlanRouteCode.getPlanRevision(),
                        priorPlanRouteCode.getRoutingRevision(),  // TFS-2506384: Changed from getMrpRouteRev()
                        priorPlanRouteCode.getAlternate());

                for(GWorkOrders workOrder : workOrders) {

                    Map<String, Long> opStepToGroupIdMap = new HashMap<>();
                    populateOpStepToGroupIdMapFromWo(workOrder, opStepToGroupIdMap);

                    workOrder.setTemplateRouteCodeUsed(priorPlanRouteCode.getRouteCode());
                    workOrder.setTemplateRouteRevUsed(priorPlanRouteCode.getAuditTrailRevision());  // TFS-2506384: Changed from getRouteRev()
                    workOrder.setTemplateRouteNumberUsed(priorPlanRouteCode.getRouteNumber());

                    workOrder.setHostLastImportDate(priorPlanRouteCode.getHostLastImportDate());
                    workOrder.setHostMrpType(priorPlanRouteCode.getHostMrpType());
                    workOrder.setHostOrganization(priorPlanRouteCode.getHostOrganization());

                    workOrder.setRoutingRevision(priorPlanRouteCode.getRoutingRevision());  // TFS-2506375  // TFS-2506384: Changed from getMrpRouteRev()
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
                        workOrderOperationSteps.setDateModifiedStep(dateUtils.getCurrentUTCDate());

                        ZNextId zNextIdStepSN = workOrderOperationStepsDAO.getNext("G_WORK_ORDER_OPERATION_STEPS", workOrderOperationSteps.getBusinessUnit(), "STEP_SN");
                        workOrderOperationSteps.setStepSn(zNextIdStepSN.getNextId());

                        setStepGroupId(workOrderOperationSteps, opStepToGroupIdMap);

                        workOrderOperationSteps.setWorkOrder(workOrder.getWorkOrder());
                        workOrderOperationSteps.setBusinessUnit(workOrder.getBusinessUnit());
                        workOrderOperationSteps.setRStatus("A");
                        workOrderOperationSteps.setGWorkOrderOperStepsPk(0);
                        workOrderOperationSteps.setStepOrderMtsn(0);
                        workOrderOperationSteps.setAuditTrailRevision(workOrder.getAuditTrailRevision());
                        workOrderOperationSteps.setStepOrderAttachmentGrp(0);
                        if("Y".equals(workOrderOperationSteps.getAltOperation())) {
                            workOrderOperationSteps.setOperationStatus("A");
                        } else {
                            workOrderOperationSteps.setOperationStatus("W");
                        }
                        workOrderOperationSteps.setPlanApprovalStatus("APPROVED");
                        workOrderSerive.decideStepPlanNumberWhileAddingWoOpStep(workOrderOperationSteps);
                        workOrderOperationSteps.setMfgPercentageCmplt(0L);
                        workOrderOperationSteps.setStepQty(workOrder.getOrderQty());
                        objectsToSaveOrUpdate.add(workOrderOperationSteps);
                    }
                }

                manufacturingPlanDAO.saveOrUpdateObjects(objectsToSaveOrUpdate);

                // Populate custom data summary for all saved operation steps
                for (Object obj : objectsToSaveOrUpdate) {
                    if (obj instanceof GWorkOrderOperationSteps) {
                        shopFloorService.populateCustomDataSummaryForOperationStep((GWorkOrderOperationSteps) obj);
                    }
                }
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
        AttachmentManager attachMgr = new AttachmentManager();
        ReportResponseDTO responsePdf = this.fillManufacturingPlanReport(compiledReportFilePath, request, attachmentList, attachMgr);
        if (request.isIncludeAttachments() && (attachmentList.size() > 0 || attachMgr.size() > 0)) {
            ReportRequestToWriteDTO reportToWrite = new ReportRequestToWriteDTO();
            reportToWrite.setReportResponse(responsePdf);
            if (attachmentList.size() > 0) {
                reportToWrite.setAttachmentList(attachmentList);
            }
            else if (attachMgr.size() > 0) {
                reportToWrite.setAttachmentResponseList(attachMgr.getAttachmentList());
                reportToWrite.setAttachResponseListAvailable(true);
            }
            reportToWriteList.add(reportToWrite);
            response = reportService.generateZipReport(reportToWriteList, "ManufacturingPlanReport", request.getBusinessUnit(), false);
        } else {
            response = responsePdf;
        }
        return response;
    }
    
    public ReportResponseDTO fillManufacturingPlanReport(String compiledReportFilePath, GetManufacturingPlanReportRequestDTO request, List <AttachmentRequestDTO> attachmentList, AttachmentManager attachMgr) throws JRException, Throwable {
        List<String> businessUnits = new ArrayList<>(1);
        businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());;
        List<String> businessUnitListForReport = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        ReportResponseDTO response = new ReportResponseDTO();
        Map parameters = new HashMap();

        List<MemoTextForReportDTO> planCommentsContent = new ArrayList<>();
        List<MemoTextForReportDTO> changeCommentsContent = new ArrayList<>();

        ManufacturingPlanReportApprovalDTO planApproval = new ManufacturingPlanReportApprovalDTO();
        PageHeaderInfoMfgPlanReportDTO mfgPlanPageHeaderInfo = new PageHeaderInfoMfgPlanReportDTO();

        parameters.put("planData", fillManufacturingPlanPlanHeaderData(request, planCommentsContent, changeCommentsContent, planApproval,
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
        parameters.put("specificInstructionData", fillManufacturingPlanSpecificInstructionData(request, businessUnitListForReport, attachMgr));
        parameters.put("planCommentsContent", planCommentsContent);
        parameters.put("changeCommentsContent", changeCommentsContent);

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
        byte dearr[] = userInfo.getReportHeaderImage();
        if (dearr != null && request.isIncludeGraphicImage() ) {
            InputStream companyLogoStream = new ByteArrayInputStream(dearr);
            BufferedImage image = ImageIO.read(companyLogoStream);
            parameters.put("companyLogo", image);
        }
        parameters.put("showGraphicHeader", request.isIncludeGraphicImage() ? "T": "F");
       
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
                            routeCode.getAuditTrailRevision(),
                            routeCode.getRouteNumber(),
                            routeCode.getRoutingSequenceId(),
                            routeCode.getBusinessUnit(),
                            businessUnitService.getBusinessUnitList(routeCode.getBusinessUnit()),
                            routeCode.getPlanNumber(),
                            routeCode.getPlanRevision(),
                            routeCode.getRoutingRevision(),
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
        ignoreProperties.add("auditTrailRevision");  // TFS-2434522: Renamed from "routeRev" to match GRouteOperationSteps entity property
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

        if(!isNull(routeCode) && currentRevRouteCode.equals(routeCode.getRouteCode())) {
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
            List<GRouteOperationStepsDetailsDTO> routeOpStepData = routeCodeDetails.getOperationSteps().stream().
                    map((routeCodeDetail) -> {
                        GRouteOperationStepsDetailsDTO opStepsDetail = new GRouteOperationStepsDetailsDTO();
                        copyProperties(routeCodeDetail, opStepsDetail);
                        return opStepsDetail;
                    })
                    .collect(Collectors.toList());

            if(request.getIsWasReport()) {
                routeOpStepData = mergeOpStepWithPreviousPlanRevOpSteps(request, routeCode.getRouteCode(), routeOpStepData);
            }
            Collections.sort(routeOpStepData);
            if(!isNull(request.getSelectedRouteOpSteps()) && !request.getSelectedRouteOpSteps().isEmpty()){
                removeUnselectedActiveOperationSteps(routeOpStepData, request.getSelectedRouteOpSteps());
            }

            if(isRoutingListData || request.getIsWasReport()){
                if(routeOpStepData.isEmpty()){
                    return null;
                }
                convertOperationStepDataForMFGReport(routeOpStepData);
            }

            if(!isRoutingListData) {
                List<GOperation> operationList =  operationDAO.getOperationListForMfg(request.getPlanNumber(), request.getPlanRevision(), Collections.singletonList(request.getBusinessUnit()));
                for(GRouteOperationStepsDetailsDTO routeOperationStepsDetailsDTO : routeOpStepData){
                    GOperation operation = getOperation(operationList, routeOperationStepsDetailsDTO.getOperationCode(), request.getPlanNumber(), request.getPlanRevision());

                    if(!isNull(operation)) {
                        List<DataSegmentTypeReportDTO> dataSegmentTypeReportDTOS =
                                getShopDataByOperation(operation.getOperationCode(),
                                        operation.getGOperationPk(),
                                        operation.getRevision(),
                                        operation.getBusinessUnit());

                        routeOperationStepsDetailsDTO.setDataSegmentTypeReportDTOList(dataSegmentTypeReportDTOS);
                    }

                }
            }

            routeData.setRoutingStep(routeOpStepData);
            fillManufacturingPlanGenericApprovalData(routeData, request, routeCode, attachmentList);
            routeData.setDateModified(dateUtils.convertToBuTimeZone(routeData.getDateModified(), userInfo.getTimeZoneInfo().getTimeZone()));
            routeDataSource = reportService.convertSingleObjectToJRBeanCollection(routeData);
        }
        return routeDataSource;
    }

    private GOperation getOperation(List<GOperation> operationList, String operationCode, long planNumber, long planRevision) {
        return operationList.stream()
                .filter(op -> op.getOperationCode().equals(operationCode) &&
                        op.getPlanRevision() == planRevision &&
                        op.getPlanNumber() == planNumber)
                .findFirst()
                .orElseGet(() -> operationList.stream()
                        .filter(opFallback -> opFallback.getOperationCode().equals(operationCode) &&
                                opFallback.getCommonOperation().equals("T"))
                        .findFirst()
                        .orElse(null));
    }

    private List<DataSegmentTypeReportDTO> getShopDataByOperation(String operationCode, long operationPk, long operationRevision, String businessUnit) throws Exception {
        CustomElementGetRequestDTO customElementGetRequest = new CustomElementGetRequestDTO(operationPk,
                operationRevision, businessUnit, "SN", "shopData");
        CustomElementGetResponseDTO customElementList = customDataCaptureService.getElementsByCustomRecord(customElementGetRequest);
        LoadLayoutRequestDTO layoutRequest = new LoadLayoutRequestDTO(userInfo.getLoginId(), "operationCustomDataCapture",
                operationCode, operationRevision, businessUnit);
        LoadLayoutResponseDTO layout = uiLayoutService.loadUILayout(layoutRequest);
        String layoutObject = !isNull(layout) ? layout.getLayoutObject() : "";


        List<DataSegmentTypeReportDTO> dataSegmentTypesList = getShopDataSegmentsForReport(customElementList, operationPk, layoutObject);

        return dataSegmentTypesList;
    }

    private List<DataSegmentTypeReportDTO> getShopDataSegmentsForReport(CustomElementGetResponseDTO customElementList,
                                                                        long operationPkForTimeLapse, String layoutObj){
        List<DataSegmentTypeReportDTO> dataSegmentTypesList = new ArrayList<>();
        if (!isNull(customElementList.getElements()) && !customElementList.getElements().isEmpty() && !isNullorEmpty(layoutObj)) {
            ObjectMapper mapper = new ObjectMapper();
            try {
                JsonNode layoutJson = mapper.readTree(layoutObj);
                JsonNode uiElementList = !isNull(layoutJson)  ? layoutJson.get("customDataCaptureView") : null;
                if (!isNull(uiElementList)) {
                    for (int i = 0; i < uiElementList.size(); i++) {
                        JsonNode uiElement = uiElementList.get(i);
                        CustomElementDTO customElement = customElementList.getElements().stream()
                                .filter(elem -> elem.getElementId() == uiElement.get("id").asLong()).findFirst().orElse(null);
                        if (!isNull(customElement) && !"P".equals(customElement.getDataCaptureLevel())) {
                            dataSegmentTypesList.add(reportService.getFormattedCustomDataForReport(customElement, operationPkForTimeLapse,
                                    "shopData", null, null, null, null, null));
                        }

                    }
                }
            } catch (Exception ex) {
                logger.error(ex.getMessage(), ex);
            }
        }

        return dataSegmentTypesList;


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
    
    private JRBeanCollectionDataSource fillManufacturingPlanPlanHeaderData(GetManufacturingPlanReportRequestDTO request, List<MemoTextForReportDTO> planCommentsContent,
                                                                           List<MemoTextForReportDTO> changeCommentsContent, ManufacturingPlanReportApprovalDTO planApproval,
                                                                           List<String> businessUnits, List <AttachmentRequestDTO> attachmentList,
                                                                           PageHeaderInfoMfgPlanReportDTO mfgPlanPageHeaderInfo) {
        JRBeanCollectionDataSource manufacturingPlanDataSource = null;
        ManufacturingPlanDTO manufacturingPlan = manufacturingPlanDAO.getManufacturingPlanForReport(request.getPlanNumber(), request.getPlanRevision(), request.getBusinessUnit(), businessUnits);
        if (!isNull(manufacturingPlan)) {
            List<MemoTextForReportDTO> planComments = reportService.getPrintableMemoTextDtoFromMtsn("G", manufacturingPlan.getBusinessUnit(), manufacturingPlan.getPlanCommentsMtsn());
            List<MemoTextForReportDTO> changeComments = reportService.getPrintableMemoTextDtoFromMtsn("G", manufacturingPlan.getBusinessUnit(), manufacturingPlan.getChangeCommentsMtsn());
            if (!planComments.isEmpty()) {
                planCommentsContent.addAll(planComments);
            }
            if (!changeComments.isEmpty()) {
                changeCommentsContent.addAll(changeComments);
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
        String buTimeZoneInfo = userInfo.getTimeZoneInfo().getTimeZone();
        List<MfgOperationCodeForReportDTO> operationCodeData = getOperationCodeDataForReport(request.getPlanNumber(), request.getPlanRevision(), businessUnits);
        if(request.getIsWasReport()) {
            operationCodeData = mergeOldPlanRevisionDataWithCurrentOperation(request, operationCodeData,businessUnits);
        }
        if(!isNull(request.getSelectedRouteOpSteps()) && !request.getSelectedRouteOpSteps().isEmpty()){
            removeUnselectedActiveOperationData(request, operationCodeData);
        }

        if (!isNull(operationCodeData) && !operationCodeData.isEmpty()) {

            List<GOperation> operationList =  operationDAO.getOperationListForMfg(request.getPlanNumber(), request.getPlanRevision(), Collections.singletonList(request.getBusinessUnit()));

            for (MfgOperationCodeForReportDTO operationCode: operationCodeData) {
                operationCode.setDateModified(dateUtils.convertToBuTimeZone(operationCode.getDateModified(), buTimeZoneInfo));
                operationCode.convertOperationMethodKeyToValue();

                GOperation operation = getOperation(operationList, operationCode.getOperationCode(), request.getPlanNumber(), request.getPlanRevision());

                List<DataSegmentTypeReportDTO> dataSegmentTypeReportDTOS =
                        getShopDataByOperation(operation.getOperationCode(),
                                operation.getGOperationPk(),
                                operation.getRevision(),
                                operation.getBusinessUnit());
                operationCode.setDataSegmentTypeReportDTOList(dataSegmentTypeReportDTOS);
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
    
    private JRBeanCollectionDataSource fillManufacturingPlanSpecificInstructionData(GetManufacturingPlanReportRequestDTO request, List<String> businessUnits,  AttachmentManager attachMgr) throws Exception {
        JRBeanCollectionDataSource response = null;
        if(!request.getPrintSpecificInsDetail()) {
            return null;
        }
        List<SnSpecInstructionsReportDTO> specificInstructionData = new ArrayList<>();
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(userInfo.getBusinessUnit());
        List<SnSpecInstructions> specificInstructionList = getSnSpecificInstrunctionsForPlanReport(request.getPlanNumber(), request.getPlanRevision(), snSetup.getSubstWorkOrder(), businessUnits,
                request.getSelectedRouteOpSteps());
        specificInstructionList = timeZoneConvertService.convertTimeZoneForSpecInstruction(specificInstructionList);
        Collections.sort(specificInstructionList, SnSpecInstructions.snSpecInstrucComparatorByStepSubStep);

        if (!request.getIsWasReport()) {
            specificInstructionData = populateSpecificInstructionDTO(specificInstructionList, null, false, attachMgr, request.isIncludeAttachments());
        } else if(request.getPlanRevision() > 1){
            specificInstructionData = getSpecificInstructionDTOForIsWasReport(request, specificInstructionList, businessUnits, attachMgr);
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
                                                                                      List<SnSpecInstructions> currentSpecificInstructionList, List<String> businessUnits, AttachmentManager attachMgr) throws SQLException {
        SnSetupDTO snSetup = snSetUpDAO.getSnSetup(userInfo.getBusinessUnit());
        List<SnSpecInstructions> previousSpecificInstructionList = manufacturingPlanDAO.getSpecificInstructiosForPlan(request.getPlanNumber(), request.getPlanRevision() - 1, businessUnits, true, snSetup.getSubstWorkOrder());
        List<SnSpecInstructions> currentSpecificInstructionWithFirstRevision = manufacturingPlanDAO.getSpecificInstructionWithFirstRevisionForPlan(request.getPlanNumber(), request.getPlanRevision(), businessUnits);
        List<SnSpecInstructionsReportDTO> specificInstructionList = new ArrayList<>();
        List<SnSpecInstructions> deletedSpecificInstruction = getDeleteSpecificInstructionList(currentSpecificInstructionList, currentSpecificInstructionWithFirstRevision, businessUnits);
        specificInstructionList.addAll(populateSpecificInstructionDTO(deletedSpecificInstruction, "WAS", true, attachMgr, request.isIncludeAttachments()));
        specificInstructionList.addAll(getEditedSpecificInstructionList(currentSpecificInstructionList, previousSpecificInstructionList, businessUnits, attachMgr, request.isIncludeAttachments()));
        sortSpecificInstruction(specificInstructionList);
        return specificInstructionList;
    }

    private void sortSpecificInstruction(List<SnSpecInstructionsReportDTO> specificInstructionList){
        if (specificInstructionList == null) {
            return;
        }

        Collections.sort(specificInstructionList, (specIns1, specIns2) -> {
            int comparison;
            Long stepOrder1 = (specIns1 != null && specIns1.getStepOrder() != null) ? specIns1.getStepOrder() : 0L;
            Long stepOrder2 = (specIns2 != null && specIns2.getStepOrder() != null) ? specIns2.getStepOrder() : 0L;
            Long subStepOrder1 = (specIns1 != null && specIns1.getStepOrderSub() != null) ? specIns1.getStepOrderSub() : 0L;
            Long subStepOrder2 = (specIns2 != null && specIns2.getStepOrderSub() != null) ? specIns2.getStepOrderSub() : 0L;
            comparison = Math.toIntExact(stepOrder1 - stepOrder2);
            if (comparison == 0) {
                comparison = Math.toIntExact(subStepOrder1 - subStepOrder2);
            }
            return comparison;
        });
    }


    private List<SnSpecInstructionsReportDTO> getEditedSpecificInstructionList(List<SnSpecInstructions> currentSpecificInstructionList, List<SnSpecInstructions> previousSpecificInstructionList, List<String> businessUnits, AttachmentManager attachMgr, boolean isIncludeAttachments) throws SQLException {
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
        mergedEditedAndPrevPlanRevInstructions.addAll(populateSpecificInstructionDTO(editedSnSpecInstructionList, "IS", false, attachMgr, isIncludeAttachments));
        mergedEditedAndPrevPlanRevInstructions.addAll(populateSpecificInstructionDTO(prevPlanRevSnSpecInstructionThatWasEdited, "WAS", false, attachMgr, isIncludeAttachments));
        return mergedEditedAndPrevPlanRevInstructions;
    }

    private  List<SnSpecInstructions> getDeleteSpecificInstructionList(List<SnSpecInstructions> currentSpecificInstructionList,
                                                                                List<SnSpecInstructions> currentSpecificInstructionWithFirstRevision,
                                                                                List<String> businessUnits) {
        Map<String, Boolean> currentSpecificInstructionWithFirstRevisionMap = populateSpecificInstructionMapFromList(currentSpecificInstructionWithFirstRevision);
        List<SnSpecInstructions> deletedSnSpecInstructionList = new ArrayList<>();
        for(SnSpecInstructions snSpecInstructions : currentSpecificInstructionList) {
            SnSpecInstructions snSpecInstructionsAtFirstRevision = manufacturingPlanDAO.getSnSpecificInstructionAtFirstRevision(snSpecInstructions, businessUnits);
            if(isNull(snSpecInstructionsAtFirstRevision)) {
                continue;
            }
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
        return !isNull(snSpecInstructions) ? snSpecInstructions.getStepOrder() +
                ":" + snSpecInstructions.getStepOrderSub() +
                ":"+ snSpecInstructions.getOperationCode() +
                ":" + snSpecInstructions.getRouteCode() +
                ":" + snSpecInstructions.getRouteNumber()  +
                ":" + snSpecInstructions.getRoutingRevision() +  // TFS-2506375
                ":" + snSpecInstructions.getAttachmentGrp() +
                ":"+ snSpecInstructions.getAttachmentGrpViewable() +
                ":" + snSpecInstructions.getSpecInstMtsn() +
                ":" + snSpecInstructions.getBusinessUnit() +
                ":" + snSpecInstructions.getPartNumber() +
                ":" + snSpecInstructions.getWorkOrder() +
                ":" + snSpecInstructions.getPartRevision() +
                ":" + snSpecInstructions.getAlternate()
                : null;
    }


    private Map<String, Boolean> populateSpecificInstructionMapFromList(List<SnSpecInstructions> specificInstructionList) {
        Map<String, Boolean> map = new HashMap<>();
        for(SnSpecInstructions snSpecInstructions : specificInstructionList) {
            String key = getSpecificInstructionMapKey(snSpecInstructions);
            map.put(key, true);
        }
        return map;
    }

    private List<SnSpecInstructionsReportDTO> populateSpecificInstructionDTO(List<SnSpecInstructions> specificInstructionList, String isWasValue, boolean isDeleted, AttachmentManager attachMgr, boolean isInsertAttachment) throws SQLException {
        List<SnSpecInstructionsReportDTO> specificInstructionData = new ArrayList<>();
        for(SnSpecInstructions specInstructions : specificInstructionList){
            SnSpecInstructionsReportDTO specInstructionsReportDTO = new SnSpecInstructionsReportDTO();
            copyProperties(specInstructions, specInstructionsReportDTO);
            List<MemoTextForReportDTO> memoTextForReportDTOList = reportService.getPrintableMemoTextDtoFromMtsn("SN", specInstructionsReportDTO.getBusinessUnit(), specInstructionsReportDTO.getSpecInstMtsn());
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
                    customElementResponse, operationPkForOperationTimeLapse, "manufacturingPlanReport", specInstructions.getSnSpecInstructionsPk());
            specInstructionsReportDTO.setSpecInstructionEditorDTO(specificInstructionEditorDTOList);
            specInstructionsReportDTO.setDeleted(isDeleted);
            specInstructionsReportDTO.setIsWas(isWasValue);
            List<String> attachNames = new ArrayList<>();
            if ( isInsertAttachment && specInstructions.getAttachmentGrpViewable() > 0) {
                List<String> list = reportService.getAttachmentList(attachMgr,
                        new AttachmentRequestDTO("SN", "A", specInstructions.getAttachmentGrpViewable(), specInstructions.getBusinessUnit()),
                        true );
                attachNames.addAll(list);
            }
            if ( isInsertAttachment && specInstructions.getAttachmentGrp() > 0) {
                List<String> list = reportService.getAttachmentList(attachMgr,
                        new AttachmentRequestDTO("SN", "A", specInstructions.getAttachmentGrp(), specInstructions.getBusinessUnit()),
                        true );
                attachNames.addAll(list);
            }
            specInstructionsReportDTO.setAttachNames(attachNames);
            specificInstructionData.add(specInstructionsReportDTO);
        }
        return specificInstructionData;
    }
    
    private JRBeanCollectionDataSource fillManufacturingPlanSummaryChangeData(GetManufacturingPlanReportRequestDTO request, List<String> businessUnits) {
        List <GManufacturingChangeRecord> summaryChangeData = manufacturingPlanDAO.getSummaryChangeEventRecord(request.getPlanNumber(), request.getPlanRevision(), businessUnits, null);
        String buTimeZoneId = userInfo.getTimeZoneInfo().getTimeZone();
        if (!isNull(summaryChangeData) && summaryChangeData.size() > 0) {
            for (GManufacturingChangeRecord summaryChangeRecord: summaryChangeData) {
                summaryChangeRecord.setDateModified(dateUtils.convertToBuTimeZone(summaryChangeRecord.getDateModified(), buTimeZoneId));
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
                workOrder.getAuditTrailRevision());
        List<GWorkOrderOperationSteps> allOldWoOpSteps = workOrderDAO.getWorkOrderOpStepList(workOrder.getWorkOrder(),
                businessUnitList, workOrder.getAuditTrailRevision(), false);

        Date now = dateUtils.getCurrentUTCDate();

        workOrder.setAuditTrailRevision(workOrder.getAuditTrailRevision() + 1);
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
                newStep.setMfgPercentageCmplt(0L);
                stepListToCopy.add(newStep);
            }
        } else {
            stepListToCopy = req.getWoStepsToCopy();
        }

        if(isNullorEmpty(req.getCopyAsHostForNonMatchingStepsFromHost())) {
            req.setCopyAsHostForNonMatchingStepsFromHost("F");
        }

        for (GWorkOrderOperationSteps oldStep: stepListToCopy) {
            GWorkOrderOperationSteps newStep = new GWorkOrderOperationSteps();
            copyProperties(oldStep, newStep);
            newStep.setFromHost("F");
            newStep.setGroupId(0);
            boolean doesSourceStepOverlapToAnyExistingStep = false;
            for(GWorkOrderOperationSteps oldWoStep: oldWoSteps) {
                if(newStep.getStepOrder() == oldWoStep.getStepOrder() && newStep.getStepOrderSub() == oldWoStep.getStepOrderSub()) {
                    newStep.setGroupId(oldWoStep.getGroupId());
                    newStep.setFromHost(oldWoStep.getFromHost());
                    doesSourceStepOverlapToAnyExistingStep = true;
                    break;
                }
            }

            if(!doesSourceStepOverlapToAnyExistingStep && "T".equals(oldStep.getFromHost())) {
                newStep.setFromHost(req.getCopyAsHostForNonMatchingStepsFromHost());
            }
            
            if ("F".equals(newStep.getFromHost())) {
                clearNonHostCopyStepHostFields(newStep);
            }

            GOperation operation;

            if (newStep.getGOperationHistPk() == null || newStep.getGOperationHistPk() == 0) {
                operation = operationDAO.getOperation(newStep.getOperationCode(), newStep.getPlanNumber(), newStep.getPlanRevision(), businessUnitList);
            } else {
                operation = operationDAO.getOperationByHist(newStep.getGOperationHistPk());
            }

            if(operation == null) {
                // if not found then it is a common operation
                // the plan number in step is used to identify route code
                // but in work order step it is used to identify operation
                newStep.setPlanNumber(0);
                newStep.setPlanRevision(0);
            }

            newStep.setWhoModifiedStep(userInfo.getLoginId());
            newStep.setDateModifiedStep(now);
            newStep.setAuditTrailRevision(workOrder.getAuditTrailRevision());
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
            if(isNull(newStep.getMfgPercentageCmplt())) {
                newStep.setMfgPercentageCmplt(0L);
            }
            if(isNull(newStep.getStepQty())) {
                newStep.setStepQty(workOrder.getOrderQty());
            }

            Long stepOrder = 0L;
            Long stepOrderSub = 0L;


            List<SnSpecInstructions> specificInstructionsList;
            Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts = new HashMap<>();
            Map<Long, Long> previousSpecInstPkToUpdatedSpecInstSn = new HashMap<>();
            WoOpStepResultTextDTO woOpStepResult = new WoOpStepResultTextDTO();
            copyProperties(oldStep, woOpStepResult);

            if ("workOrder".equals(req.getCopyStepsFrom())) {
                for(GWorkOrderOperationSteps initAddstep : req.getInitWoStepsToCopy()){
                    if(initAddstep.getGWorkOrderOperStepsPk() == oldStep.getGWorkOrderOperStepsPk()){
                        stepOrder = initAddstep.getStepOrder();
                        stepOrderSub = initAddstep.getStepOrderSub();
                        break;
                    }
                }
                specificInstructionsList = workOrderSerive.getSpecificInstructionsByOperationForCopy(workOrder,
                        woOpStepResult, operation, businessUnitList, dataSegmentsOfPlanZeroInsts, stepOrder, stepOrderSub, previousSpecInstPkToUpdatedSpecInstSn, true);
            } else{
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
                specificInstructionsList = workOrderSerive.getSpecificInstructionsByOperationForCopy(workOrder,
                        woOpStepResult, operation, businessUnitList, dataSegmentsOfPlanZeroInsts, stepOrder, stepOrderSub, previousSpecInstPkToUpdatedSpecInstSn, false);
            }

            if (!isNull(specificInstructionsList) && !specificInstructionsList.isEmpty()) {
                if ("workOrder".equals(req.getCopyStepsFrom())) {
                    // Inactivate the existing specific instructions and remove existing specific instructions from specificInstructionsList list
                    inactivateExistingSpecificInstructions(specificInstructionsList);
                }

                shopFloorDAO.saveOrUpdateSpecificInstructionList(specificInstructionsList);
                updateDataSegmentsForPlanZeroInstructions(dataSegmentsOfPlanZeroInsts, req.getBusinessUnit());
                if(!previousSpecInstPkToUpdatedSpecInstSn.isEmpty()) {
                    prepareOperationTimeLapseDataAndCopyToNewSpecInst(previousSpecInstPkToUpdatedSpecInstSn, specificInstructionsList);
                }
            }

            newStep.setMfgPercentageCmplt(0L);
            allOldWoOpSteps.stream().filter(step ->
                            step.getStepOrder() == newStep.getStepOrder() && step.getStepOrderSub() == newStep.getStepOrderSub())
                    .findAny().ifPresent(oldOpStep -> newStep.setGroupId(oldOpStep.getGroupId()));
            shopFloorService.saveOperationStepWithCustomData(newStep, true);
        }

        if (req.getgSerialAssignPkList() != null && !req.getgSerialAssignPkList().isEmpty()) {
            List < SerialOperationStepRelationRequestDTO > serialOperationStepRelationList = new ArrayList<>();

            for (GWorkOrderOperationSteps step: stepListToCopy) {
                serialOperationStepRelationList.add(setEachSerialOperationStepRelation(req, step));
            }
            workOrderSerive.saveMultipleSerialOperationStepRelation(serialOperationStepRelationList);
        }

        List<WoOpStepResultDTO> WoOpStepRelList = workOrderDAO.getWorkOrderOpStepRelationWithOperationPlan(workOrder.getWorkOrder(),
                workOrder.getBusinessUnit(), businessUnitList, workOrder.getAuditTrailRevision());
        response.setWorkOrder(workOrder);
        response.setWoOperationStepsList(workOrderSerive.getWoOpStepRelText(WoOpStepRelList));
        return response;
    }

        public SerialOperationStepRelationRequestDTO setEachSerialOperationStepRelation(CopyStepsToWorkOrderRequestDTO req,
                GWorkOrderOperationSteps routeOperationStep) {
            SerialOperationStepRelationRequestDTO newList = new SerialOperationStepRelationRequestDTO();

            newList.setBusinessUnit(req.getBusinessUnit());
            newList.setgSerialAssignPkList(req.getgSerialAssignPkList());
            newList.setWorkOrder(req.getWorkOrder().getWorkOrder());
        newList.setStepOrder(routeOperationStep.getStepOrder());
        newList.setStepOrderSub(routeOperationStep.getStepOrderSub());
        newList.setOperationCode(routeOperationStep.getOperationCode());
        return newList;
    }

    public boolean isGenericSpecificInstruction(SnSpecInstructions instruction) {
        return (instruction.getPartNumber() != null) && (!instruction.getPartNumber().equals("N/A"));
    }

    public boolean cloneSpecificInstructionsToPlanForOperationStep(GRouteOperationSteps step,
                                                                GManufacturingPlan toPlan,
                                                                GOperation origOperation,
                                                                List<SnSpecInstructions> instructionsList,
                                                                Map<Long,SnSpecInstructions> instructionRelList,
                                                                List<String> businessUnitList,
                                                                String routeCode,
                                                                Long routeNumber,
                                                                long stepOrder,
                                                                long stepOrderSub) throws Exception {
        return cloneSpecificInstructionsToPlanForOperationStep(step, toPlan, origOperation, instructionsList, instructionRelList, businessUnitList, routeCode, routeNumber, stepOrder, stepOrderSub, null, null, null);
    }

    private boolean cloneSpecificInstructionsToPlanForOperationStep(GRouteOperationSteps step,
                                                                GManufacturingPlan toPlan,
                                                                GOperation origOperation,
                                                                List<SnSpecInstructions> instructionsList,
                                                                Map<Long,SnSpecInstructions> instructionRelList,
                                                                List<String> businessUnitList,
                                                                String routeCode,
                                                                Long routeNumber,
                                                                long stepOrder,
                                                                long stepOrderSub,
                                                                SnSetupDTO preloadedSnSetup,
                                                                Set<String> preloadedDestInstKeys,
                                                                Map<Long, List<SnSpecInstructions>> preloadedSrcInstructionsByPlanNumber) throws Exception {
        Date currentDBDate = dateUtils.getCurrentUTCDate();
        SnSetupDTO snSetup = preloadedSnSetup != null ? preloadedSnSetup : snSetUpDAO.getSnSetup(toPlan.getBusinessUnit());

        // Check if instructions already exist in destination plan for this step
        boolean hasExistingInstructions;
        if (preloadedDestInstKeys != null) {
            String destKey = step.getOperationCode() + "_" + step.getStepOrder() + "_" + step.getStepOrderSub();
            hasExistingInstructions = preloadedDestInstKeys.contains(destKey);
        } else {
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
            hasExistingInstructions = existingSpecInstForCurrentPlan != null && !existingSpecInstForCurrentPlan.isEmpty();
        }
        if (hasExistingInstructions) {
            // Specific Instruction for current plan already exists. No need to clone generic instructions later
            return false;
        }

        boolean isCommonOperation = origOperation != null && "T".equals(origOperation.getCommonOperation());
        // 2 cases
        // 1. Step is being cloned from another plan to the toPlan, in that case we should clone instruction specific to that step
        // 2. Step is part of the toPlan and being added/edited by apply routes, in this case for common operation we should clone instruction associated to that operation's plan
        // Edge case: In copy steps if user selects the same route code having same plan details as of the toPlan, (copying self to self), in that case the existingSpecInstForCurrentPlan check is resolving the issue of duplicating/inserting incorrect instructions
        boolean stepIsAlreadyRelatedToTheToPlan = Objects.equals(step.getPlanNumber(), toPlan.getPlanNumber()) && Objects.equals(step.getPlanRevision(), toPlan.getPlanRevision());
        boolean usePlanNumberOfOperation = isCommonOperation && (Objects.equals(step.getPlanNumber(), 0L) || stepIsAlreadyRelatedToTheToPlan);

        if(stepOrder == 0 && stepOrderSub == 0){
            stepOrder = step.getStepOrder();
            stepOrderSub = step.getStepOrderSub();
        }
        Long planNumber = usePlanNumberOfOperation ? origOperation.getPlanNumber(): step.getPlanNumber();
        Long planRevision = usePlanNumberOfOperation ? origOperation.getPlanRevision(): step.getPlanRevision();
        if (planNumber == 0 && planRevision == 0) {
            // The added step is from a routing with planNumber = 0. So generic instructions should be cloned later
            return true;
        }

        boolean withNoRouteCode = Objects.equals(step.getPlanNumber(), 0L) || usePlanNumberOfOperation;
        boolean includeInstructionsWithNoSteps = Objects.equals(step.getPlanNumber(), 0L) || usePlanNumberOfOperation;
        List<SnSpecInstructions> instructions;
        if (preloadedSrcInstructionsByPlanNumber != null && preloadedSrcInstructionsByPlanNumber.containsKey(planNumber)) {
            instructions = filterSourceInstructions(preloadedSrcInstructionsByPlanNumber.get(planNumber),
                    step.getOperationCode(), withNoRouteCode, stepOrder, stepOrderSub, includeInstructionsWithNoSteps);
        } else {
            instructions = manufacturingPlanDAO.getSpecificInstructionsWithNoWorkOrderForPlan(
                    planNumber, planRevision, businessUnitList, step.getOperationCode(), null,
                    withNoRouteCode, stepOrder, stepOrderSub, includeInstructionsWithNoSteps);
        }
        if ((instructions == null || instructions.isEmpty()) && stepIsAlreadyRelatedToTheToPlan) {
            // The added step is from a routing with a non Zero Plan. No need to clone generic instructions later
            return false;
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
            instruction.setRoutingRevision(toPlan.getRoutingRevision());  // TFS-2506375
            instruction.setAlternate(toPlan.getAlternate());
            instruction.setStepOrder(step.getStepOrder());
            instruction.setStepOrderSub(step.getStepOrderSub());
            instruction.setRouteCode(routeCode);
            instruction.setRouteNumber(routeNumber);
            if(!instruction.getBusinessUnit().equals(toPlan.getBusinessUnit())) {
                specInstructionService.changeBusinessUnitOfSpecificInstruction(instruction, toPlan.getBusinessUnit());
            }
            specInstructionService.copyAttachmentsAndUpdateDmWhereUsed(instruction, instruction.getBusinessUnit().equals(toPlan.getBusinessUnit()));
            instructionsList.add(instruction);
        }
        return false;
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
     * @return false if generic specific instructions should not be cloned later. (When plan number != 0 or plan revision != 0)
     * @return true if generic specific instructions should be cloned later. (When plan number = 0 and plan revision = 0)
     */
    private boolean cloneSpecInstForCurrentOpStep(
            GRouteOperationSteps step,
            GManufacturingPlan plan,
            GOperation origOperation,
            List<SnSpecInstructions> instructionsList,
            Map<Long, SnSpecInstructions> instructionRelList,
            List<String> businessUnitList,
            String routeCode,
            Long routeNumber,
            long stepOrder,
            long stepOrderSub) throws Exception {
        return cloneSpecInstForCurrentOpStep(step, plan, origOperation, instructionsList, instructionRelList, businessUnitList, routeCode, routeNumber, stepOrder, stepOrderSub, null, null, null);
    }

    private boolean cloneSpecInstForCurrentOpStep(
            GRouteOperationSteps step,
            GManufacturingPlan plan,
            GOperation origOperation,
            List<SnSpecInstructions> instructionsList,
            Map<Long, SnSpecInstructions> instructionRelList,
            List<String> businessUnitList,
            String routeCode,
            Long routeNumber,
            long stepOrder,
            long stepOrderSub,
            SnSetupDTO preloadedSnSetup,
            Set<String> preloadedDestInstKeys,
            Map<Long, List<SnSpecInstructions>> preloadedSrcInstructionsByPlanNumber) throws Exception {
        // Cases:
        // If cloning from another plan, then clone all instructions related to the source plan despite of the common operation check
        // If not and the operation is common, then cloning only if the operation allows
        boolean sourceNonZeroPlanIsDifferentFromToPlan = step.getPlanNumber() != 0 && (step.getPlanNumber() != plan.getPlanNumber() || step.getPlanRevision() != plan.getPlanRevision());
        if (sourceNonZeroPlanIsDifferentFromToPlan || !ignoreCloningSpecInstForThisOperation(origOperation)) {
            return cloneSpecificInstructionsToPlanForOperationStep(step, plan, origOperation, instructionsList, instructionRelList, businessUnitList, routeCode, routeNumber, stepOrder, stepOrderSub, preloadedSnSetup, preloadedDestInstKeys, preloadedSrcInstructionsByPlanNumber);
        }
        return false;
    }

    private void populateOpStepToGroupIdMapFromWo(GWorkOrders workOrder, Map<String, Long> opStepToGroupIdMap) {
        List<GWorkOrderOperationSteps> oldWoSteps = workOrderDAO.getGWorkOrderOperationStepsWithoutAlternateCheck(
                workOrder.getWorkOrder(),
                workOrder.getBusinessUnit(),
                workOrder.getAuditTrailRevision());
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

        // FIX: Reset SPEC_INST_MTSN to 0 to prevent sharing custom records with parent instruction
        // Each copied instruction should have its own custom record created when data segments are saved
        instCopy.setSpecInstMtsn(0L);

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

        Date now = dateUtils.getCurrentUTCDate();

        for (GWorkOrders childWO : childWOList) {

            // Update child Work Order
            childWO.setPlanApprovalStatus("APPROVED");
            childWO.setDateModifiedRouting(now);
            childWO.setChangeEventParentWorkOrder(null);
            childWO.setAuditTrailRevision(childWO.getAuditTrailRevision() + 1);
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
                updatedChildOpStep.setAuditTrailRevision(childWO.getAuditTrailRevision());
                updatedChildOpStep.setChangeEventNum(childWO.getChangeEventNum());
                updatedChildOpStep.setWhoModifiedStep(userInfo.getLoginId());
                updatedChildOpStep.setDateModifiedStep(now);
                updatedChildOpStep.setPlanApprovalStatus("APPROVED");
                //updatedChildOpStep.setFromHost("F"); TCS-2981 - Why are we setting it to F
                updatedChildOpStep.setGWorkOrderOperStepsPk(0);
                updatedChildOpStep.setStepSn(0);
                updatedChildOpStep.setStepQty(isNull(updatedChildOpStep.getStepQty()) ? workOrder.getOrderQty() : updatedChildOpStep.getStepQty());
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
                ext.setPlanNumber(childWO.getPlanNumber());
                ext.setPlanRevision(childWO.getPlanRevision());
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

    public GOperation getOperationOfSpecificInstruction(SnSpecInstructions specInstructions) {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(specInstructions.getBusinessUnit());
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
        mfgPlanPageHeaderInfo.setRoutingRevision(manufacturingPlan.getRoutingRevision());  // TFS-2506375
        mfgPlanPageHeaderInfo.setAlternate(manufacturingPlan.getAlternate() != null ? manufacturingPlan.getAlternate() : "");
        mfgPlanPageHeaderInfo.setRouteCode(manufacturingPlan.getRouteCode());
        mfgPlanPageHeaderInfo.setRouteNumber(manufacturingPlan.getRouteNumber()); // it is the route number of mfg plan not route code
    }

    private String getMfgPageHeaderInfoString(PageHeaderInfoMfgPlanReportDTO mfgPlanPageHeaderInfo) {
        String spaceAfterAttribute = "    ";
        return  "Plan: " + mfgPlanPageHeaderInfo.getPlanNum() + spaceAfterAttribute +
                "Rev: " + mfgPlanPageHeaderInfo.getPlanRev() + spaceAfterAttribute +
                "PN: " + mfgPlanPageHeaderInfo.getPartNum() + spaceAfterAttribute +
                "Rev: " + mfgPlanPageHeaderInfo.getPartRev() + spaceAfterAttribute +
                "Routing Rev: " + mfgPlanPageHeaderInfo.getRoutingRevision() + spaceAfterAttribute +  // TFS-2506375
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

     public void updateDataSegmentsForPlanZeroInstructions(Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts, String businessUnit) throws Throwable {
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
    
    public SaveUpdateManufacturingPlanResponseDTO updatePlanFromUpdatedRoute(GRouteCode routeCode, List<String> businessUnitList) throws SQLException, IOException {
        return updatePlanFromRoute(routeCode, businessUnitList, false);
    }

    public SaveUpdateManufacturingPlanResponseDTO updatePlanFromNewRoute(GRouteCode routeCode, List<String> businessUnitList) throws SQLException, IOException {
        return updatePlanFromRoute(routeCode, businessUnitList, true);
    }

    private SaveUpdateManufacturingPlanResponseDTO updatePlanFromRoute(GRouteCode routeCode, List<String> businessUnitList, boolean newRoute) throws SQLException, IOException {
        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(routeCode.getPlanNumber(),
                routeCode.getPlanRevision(), businessUnitList, null);
        SaveUpdateManufacturingPlanRequestDTO savePlanReq = new SaveUpdateManufacturingPlanRequestDTO();
        plan.setAlternate(routeCode.getAlternate());

        // TFS-2506384: Changed to use getRoutingRevision/setRoutingRevision instead of getMrpRouteRev/setMrpRouteRev
        //Manufacturing plan header's routing revision should be updated regardless of the value
        if(!isNullorEmpty(routeCode.getRoutingRevision())) {
            plan.setRoutingRevision(routeCode.getRoutingRevision());

            // TFS-2506384: For DELTEK interface, also update Part Revision to match Routing Revision
            if (hasDeltekInterfaceProfile(plan.getBusinessUnit())) {
                logger.info("DELTEK interface detected for business unit " + plan.getBusinessUnit() +
                    " - updating Part Revision to match Routing Revision: " + routeCode.getRoutingRevision());
                plan.setPartRevision(routeCode.getRoutingRevision());
            }
        }
        if(newRoute) {
            plan.setRouteNumber(routeCode.getRouteNumber());
        }
        savePlanReq.setManufacturingPlan(plan);
        savePlanReq.setActivateOrInactivate(false);
        SaveUpdateManufacturingPlanResponseDTO savePlanResp = saveUpdateManufacturingPlan(savePlanReq);
        if (!savePlanResp.hasMessage()) {
            manufacturingPlanDAO.saveOrUpdate(
                    updateChangeEventForRouting(routeCode, routeCode.getPlanNumber(), routeCode.getPlanRevision(), businessUnitList)
            );
        }
        return savePlanResp;
    }

    // TFS-2506384: Check if business unit has DELTEK interface profile
    private boolean hasDeltekInterfaceProfile(String businessUnit) {
        try {
            List<InterfaceProfileToBuDTO> interfaceProfiles = interfaceDAO.getInterfaceProfiles(businessUnit);
            if (interfaceProfiles != null) {
                return interfaceProfiles.stream()
                    .anyMatch(profile -> EnumTypes.MRP_TYPE.DELTEK.getValue().equals(profile.getMrpType()));
            }
        } catch (Exception e) {
            logger.error("Error checking DELTEK interface profile for business unit: " + businessUnit, e);
        }
        return false;
    }

    private void inactivateExistingSpecificInstructions(List<SnSpecInstructions> specificInstructionsList) {
        List<SnSpecInstructions> instructionsToInactivate = specificInstructionsList.stream().filter(item -> "I".equals(item.getRStatus())).collect(Collectors.toList());
        specificInstructionsList.removeIf(item -> "I".equals(item.getRStatus()));
        if (!instructionsToInactivate.isEmpty()) {
            shopFloorDAO.saveOrUpdateSpecificInstructionList(instructionsToInactivate);
        }
    }

    private List<SnSpecInstructions> getSnSpecificInstrunctionsForPlanReport (long planNumber, long planRevision, String substWorkOrder, List<String> businessUnitList, List<OperationStepForFilter> selectedRouteOpSteps) throws Exception {
        List<SnSpecInstructions> specificInstructionList = manufacturingPlanDAO.getSpecificInstructiosForPlan(planNumber, planRevision, businessUnitList, true, substWorkOrder);
        List<SnSpecInstructions> copiedList = new ArrayList<>(specificInstructionList);
        List<SnSpecInstructions> snSpecInstructionsListOfNonPlan = getSnSpecificInstrunctionsOfNonPlan(copiedList, planNumber, planRevision, substWorkOrder, businessUnitList, true,
                selectedRouteOpSteps);
        specificInstructionList.addAll(snSpecInstructionsListOfNonPlan);

        return specificInstructionList;
    }

    private List<SnSpecInstructions> getSnSpecificInstrunctionsOfNonPlan (List<SnSpecInstructions> takenSnSpecInstructionsList,
                                                      long planNumber, long planRevision, String substWorkOrder, List<String> businessUnitList, boolean isForReport,
                                                                          List<OperationStepForFilter> selectedRouteOpSteps) throws Exception {
        Set<String> opCodeSet = new HashSet<>();
        List<SnSpecInstructions> snSpecInstructionsListOfNonPlan = new ArrayList<>();
        RoutingStepRelationResponseDTO resp = getRouteCodeByManufacturingPlan(planNumber, planRevision, userInfo.getBusinessUnit());
        GManufacturingPlan plan = manufacturingPlanDAO.getManufacturingPlan(planNumber, planRevision, businessUnitList, null);
        if (resp != null && resp.getOperationSteps() != null) {
            for (GRouteOperationSteps step : resp.getOperationSteps()) {
                if (!isNull(selectedRouteOpSteps)) {
                    OperationStepForFilter operationStepSelected = selectedRouteOpSteps.stream().filter(x ->
                                    x.getOperationCode().equals(step.getOperationCode()) &&
                                            !isNull(x.getStepOrder()) && Objects.equals(x.getStepOrder(), step.getStepOrder()) &&
                                            !isNull(x.getStepOrderSub()) && Objects.equals(x.getStepOrderSub(),  step.getStepOrderSub())).
                            findFirst().orElse(null);
                    if (operationStepSelected == null) {
                        continue;
                    }
                }
                SnSpecInstructions inst = takenSnSpecInstructionsList.stream().filter(x ->
                                x.getOperationCode().equals(step.getOperationCode()) &&
                                        x.getStepOrder() != null && Objects.equals(x.getStepOrder(), step.getStepOrder()) &&
                                        Objects.equals(x.getStepOrderSub(),  step.getStepOrderSub())).
                        findFirst().orElse(null);

                // Getting planNumber = 0 instructions for common operations whose cloning is disabled if no plan specific instruction exists
                if (isNull(inst) && "T".equals(step.getCommonOperation()) && "F".equals(step.getCloneAssociatedSpecInst())) {
                    List<SnSpecInstructions> snSpecList = manufacturingPlanDAO.getSpecificInstructionsForMfgPlan(step.getOperationCode(),
                            step.getStepOrder(),
                            step.getStepOrderSub(),
                            0,
                            0,
                            null,
                            null,
                            null,
                            null,
                            businessUnitList,
                            substWorkOrder,
                            true);

                    if (snSpecList != null) {
                        if (isForReport) {
                            Map<Long, List<ElementSpecificDataDTO>> dataSegmentsOfPlanZeroInsts = new HashMap<>();
                            Map<Long, Long> prevSpecInstPkToUpdatedSpecInstSn = new HashMap<>();
                            List<SnSpecInstructions> instructionList = new ArrayList<>();

                            List<SnSpecInstructions> filterInsList = new ArrayList<>();
                            for(SnSpecInstructions ins : snSpecList) {
                                SnSpecInstructions dupIns = filterInsList.stream().filter(x -> Objects.equals(x.getStepOrder(), ins.getStepOrder())
                                        && Objects.equals(x.getStepOrderSub(), ins.getStepOrderSub()) && x.getOperationCode().equals(ins.getOperationCode())).findFirst().orElse(null);
                                if (isNull(dupIns)) {
                                    filterInsList.add(ins);
                                }
                            }
                            specInstructionService.cloneSpecicInstForOpStepWithPlanZero(
                                    step.getOperationCode(),
                                    step.getStepOrder(),
                                    step.getStepOrderSub(),
                                    plan.getPartNumber(),
                                    plan.getPartRevision(),
                                    step.getPlanNumber(),
                                    step.getPlanRevision(),
                                    step.getRoutingRevision(),  // TFS-2506384: Changed from getMrpRouteRev()
                                    step.getAlternate(),
                                    step.getBusinessUnit(),
                                    instructionList,
                                    dataSegmentsOfPlanZeroInsts,
                                    businessUnitList,
                                    step.getRouteCode(),
                                    step.getRouteNumber(),
                                    prevSpecInstPkToUpdatedSpecInstSn,
                                    filterInsList,
                                    true
                            );
                            snSpecInstructionsListOfNonPlan.addAll(instructionList);
                        } else {
                            for(SnSpecInstructions ins : snSpecList) {
                                SnSpecInstructions dupIns = takenSnSpecInstructionsList.stream().filter(x -> Objects.equals(x.getStepOrder(), ins.getStepOrder())
                                        && Objects.equals(x.getStepOrderSub(), ins.getStepOrderSub()) && x.getOperationCode().equals(ins.getOperationCode())).findFirst().orElse(null);

                                if(isNull(dupIns)) {
                                    snSpecInstructionsListOfNonPlan.add(ins);
                                    takenSnSpecInstructionsList.add(ins);
                                }
                            }
                        }

                        opCodeSet.add(step.getOperationCode());
                    }
                }
            }
        }

        return snSpecInstructionsListOfNonPlan;
    }

    private void deleteDmWhereUsedFromInstructions(List<SnSpecInstructions> specificInstructionList) {
        if(!isNull(specificInstructionList) && !specificInstructionList.isEmpty()) {
            for(SnSpecInstructions specificInstruction: specificInstructionList) {
                if(!isNull(specificInstruction.getAttachmentGrp()) && specificInstruction.getAttachmentGrp() > 0) {
                    dmDocumentDAO.deleteDmWhereUsed(specificInstruction.getAttachmentGrp(), "SN", specificInstruction.getBusinessUnit());
                }
            }
        }
    }

    public ManufacturingPlanResponseDTO getPlanAssociatedLockedRecordsStatus(ManufacturingPlanRequestDTO request) {
        ManufacturingPlanResponseDTO responseDTO = new ManufacturingPlanResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        boolean hasLockedRecords = false;
        StringBuilder lockMessage = new StringBuilder();
        //checking lock status of plan associated route code
        GRouteCode routeCode = gRouteCodeDAO.getRouteCodeByManufacturingPlan(
                request.getPlanNumber(),
                request.getPlanRevision(),
                businessUnitList);
        if(routeCode != null) {
            List<Long> snList = Collections.singletonList(routeCode.getGRouteCodePk());
            hasLockedRecords |= appendLockedRecords(lockMessage, "Routing", snList, "RO", businessUnitList);
        }

        //checking lock status of plan associated operation code
        List<GOperation> operationRecords = operationDAO.getOperationListByPlanNumber(
                request.getPlanNumber(),
                request.getPlanRevision(),
                businessUnitList);
        if(operationRecords != null && !operationRecords.isEmpty()) {
            List<Long> snList = operationRecords.stream()
                    .map(GOperation::getGOperationPk)
                    .collect(Collectors.toList());
            hasLockedRecords |= appendLockedRecords(lockMessage, "Operation Code", snList, "OP", businessUnitList);
        }

        //checking lock status of plan associated specific instruction
        List<SnSpecInstructions> specificInstructions = gRouteCodeDAO.getSnSpecInstructionByPlan(
                businessUnitList,
                request.getPlanNumber(),
                request.getPlanRevision());
        if(specificInstructions != null && !specificInstructions.isEmpty()) {
            List<Long> snList = specificInstructions.stream()
                    .map(SnSpecInstructions::getSpecInstSn)
                    .collect(Collectors.toList());
            hasLockedRecords |= appendLockedRecords(lockMessage, "Specific Instruction", snList, "SN", businessUnitList);
        }
        if (hasLockedRecords) {
            String message = "";
            if(request.getActionItem().equals("CANCEL_PLAN_REVISION")) {
                message = PropertyUtil.getString("MFGPLAN_ASSOCIATED_LOCK_STATUS_CHECK_FOR_REVISION_UPDATE");
            } else if(request.getActionItem().equals("READY_FOR_APPROVAL")){
                message = PropertyUtil.getString("MFGPLAN_ASSOCIATED_LOCK_STATUS_CHECK_FOR_APPPROVAL_STATUS_UPDATE");
            }
            responseDTO.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            responseDTO.setMessage( message + lockMessage);
        }
        return responseDTO;
    }

    private boolean appendLockedRecords(StringBuilder builder, String recordType, List<Long> snList, String moduleCode, List<String> businessUnitList) {
        if (snList == null || snList.isEmpty()) return false;

        List<Object[]> lockedRecords = recordLockingDAO.getRecordLockListBySN(snList, moduleCode, businessUnitList);
        if (lockedRecords.isEmpty()) return false;

        for (Object[] lockFile : lockedRecords) {
            builder.append(recordType).append(" - ")
                    .append(lockFile[0])         // login ID
                    .append(" (")
                    .append(lockFile[2])         // full name
                    .append(")\n");
        }
        return true;
    }

    public SaveUpdateManufacturingPlanResponseDTO getLatestManufacturingPlan(ManufacturingPlanRequestDTO request) throws Throwable {
        SaveUpdateManufacturingPlanResponseDTO response = new SaveUpdateManufacturingPlanResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        ManufacturingPlanDTO manufacturingPlanDTO = manufacturingPlanDAO.getLatestManufacturingPlan(request.getPlanNumber(), request.getBusinessUnit(), businessUnitList);
        response.setManufacturingPlan(manufacturingPlanDTO);
        return response;
    }

    /**
     * 1. Find out all the Operation Steps of current revision of Work Order
     * 2. Find out all the Operation Steps of the last Approved Work Order
     * 3. From above lists filter the new added/removed Inspection Type Operation Steps
     * 4. Newly added Inspection Type Operation Steps will be used to check and increment the call board count
     * 5. Decrease call board count based on the removed Inspection Type Operation Steps
     */
    public void increaseAndDecreaseWorkOrderCallBoardCount(GWorkOrders gWorkOrders) {
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(gWorkOrders.getBusinessUnit());
        List<WoOpStepResultDTO> opStepsOfLastApprovedWorkOrder = getOpStepsOfLastApprovedWorkOrder(gWorkOrders, businessUnitList);
        List<WoOpStepResultDTO> opStepsOfCurrentWorkOrder = workOrderDAO.getWorkOrderOpStepRelationWithOperationPlan(gWorkOrders.getWorkOrder(), gWorkOrders.getBusinessUnit(),
                businessUnitList, gWorkOrders.getAuditTrailRevision());
        checkAndIncreaseWorkOrderCallBoardCount(opStepsOfLastApprovedWorkOrder, opStepsOfCurrentWorkOrder);
        checkAndDecreaseWordOrderCallBoardCount(opStepsOfLastApprovedWorkOrder, opStepsOfCurrentWorkOrder);
    }

    public void checkAndIncreaseWorkOrderCallBoardCount(List<WoOpStepResultDTO> opStepsOfLastApprovedWorkOrder, List<WoOpStepResultDTO> opStepsOfCurrentWorkOrder) {
        List<WoOpStepResultDTO> newAddedInspectionOpSteps = findOpStepsDifference(opStepsOfCurrentWorkOrder, opStepsOfLastApprovedWorkOrder);
        if (!newAddedInspectionOpSteps.isEmpty()) {
            List<WoOpStepResultDTO> eligibleOpStepsForCallBoardIncrement = checkAndGetOpStepListForCallBoardIncrement(newAddedInspectionOpSteps, opStepsOfCurrentWorkOrder);
            for (WoOpStepResultDTO opStep : eligibleOpStepsForCallBoardIncrement) {
                dashboardService.increaseCallBoardCount(opStep);
            }
        }
    }

    public void checkAndDecreaseWordOrderCallBoardCount(List<WoOpStepResultDTO> opStepsOfLastApprovedWorkOrder, List<WoOpStepResultDTO> opStepsOfCurrentWorkOrder) {
        List<WoOpStepResultDTO> removedInspectionOpSteps = findOpStepsDifference(opStepsOfLastApprovedWorkOrder, opStepsOfCurrentWorkOrder);
        if (!removedInspectionOpSteps.isEmpty()) {
            List<WoOpStepResultDTO> followingInspectionOpSteps = getFollowingInspectionStepsAfterRemoval(removedInspectionOpSteps, opStepsOfCurrentWorkOrder);
            validateAndRemoveInvalidCallBoardSteps(followingInspectionOpSteps, opStepsOfCurrentWorkOrder, removedInspectionOpSteps);
        }
    }

    private List<WoOpStepResultDTO> getOpStepsOfLastApprovedWorkOrder(GWorkOrders gWorkOrders, List<String> businessUnitList) {
        List<GWorkOrdersAudit> approvedWorkOrderAudits = workOrderDAO.getApprovedWorkOrdersAudits(gWorkOrders.getWorkOrder(), gWorkOrders.getBusinessUnit());
        if (approvedWorkOrderAudits.isEmpty() || approvedWorkOrderAudits.size() < 2) {
            return new ArrayList<>();
        }
        long routeRevOfLastApprovedWorkOrder = approvedWorkOrderAudits.get(1).getAuditTrailRevision();
        return workOrderDAO.getWorkOrderOpStepRelationWithOperationPlan(gWorkOrders.getWorkOrder(), gWorkOrders.getBusinessUnit(), businessUnitList, routeRevOfLastApprovedWorkOrder);
    }

    public List<WoOpStepResultDTO> checkAndGetOpStepListForCallBoardIncrement(List<WoOpStepResultDTO> newAddedInspectionOpSteps, List<WoOpStepResultDTO> opStepsOfCurrentWorkOrder) {
        List<WoOpStepResultDTO> result = new ArrayList<>();
        for (WoOpStepResultDTO newOpStep : newAddedInspectionOpSteps) {
            if (!isInspectionOpStep(newOpStep.getLaunchExternalType()) || "C".equals(newOpStep.getOperationStatus())) {
                continue;
            }
            boolean isValidForBoardCount = isInspectionOpStepEligibleForCallBoardIncrement(opStepsOfCurrentWorkOrder, newOpStep);

            if (isValidForBoardCount) {
                result.add(newOpStep);
            }
        }
        return result;
    }

    public boolean isInspectionOpStepEligibleForCallBoardIncrement(List<WoOpStepResultDTO> opStepsOfCurrentWorkOrder, WoOpStepResultDTO inspectionOpStep) {

        // Find index of current step
        int currentIndex = -1;
        for (int i = 0; i < opStepsOfCurrentWorkOrder.size(); i++) {
            WoOpStepResultDTO opStepResultDTO = opStepsOfCurrentWorkOrder.get(i);
            if (opStepResultDTO.getStepOrder() == inspectionOpStep.getStepOrder()
                    && opStepResultDTO.getStepOrderSub() == inspectionOpStep.getStepOrderSub()
                    && opStepResultDTO.getOperationCode().equals(inspectionOpStep.getOperationCode())) {
                currentIndex = i;
                break;
            }
        }

        // Find the previous Inspection Step index
        int prevIndex = -1;
        for (int i = currentIndex - 1; i >= 0; i--) {
            if (isInspectionOpStep(opStepsOfCurrentWorkOrder.get(i).getLaunchExternalType())) {
                prevIndex = i;
                break;
            }
        }

        // Check in between
        boolean isValid = true;
        for (int i = prevIndex + 1; i < currentIndex; i++) {
            WoOpStepResultDTO opStepResultDTO = opStepsOfCurrentWorkOrder.get(i);
            String opType = opStepResultDTO.getLaunchExternalType();
            if (("N".equals(opType) || "P".equals(opType)) && !"C".equals(opStepResultDTO.getOperationStatus())) {
                isValid = false;
                break;
            }
        }
        // If two consecutive Inspection Type Steps
        if (prevIndex > 0 && (prevIndex + 1 == currentIndex)) {
            String opType = opStepsOfCurrentWorkOrder.get(prevIndex).getLaunchExternalType();
            if (isInspectionOpStep(opType) && !"C".equals(opStepsOfCurrentWorkOrder.get(prevIndex).getOperationStatus())) {
                isValid = false;
            }
        }
        return isValid;
    }

    public boolean isInspectionOpStep(String launchExternalType) {
        return "I".equals(launchExternalType) || "S".equals(launchExternalType);
    }


    public void validateAndRemoveInvalidCallBoardSteps(List<WoOpStepResultDTO> inspectionTypeOpSteps, List<WoOpStepResultDTO> opStepsOfCurrentWorkOrder, List<WoOpStepResultDTO> removedInspectionSteps) {
        for (WoOpStepResultDTO step : inspectionTypeOpSteps) {
            boolean isValidForBoardCount = isInspectionOpStepEligibleForCallBoardIncrement(opStepsOfCurrentWorkOrder, step);
            if (!isValidForBoardCount) {
                removedInspectionSteps.add(step);
            }
        }

        for (WoOpStepResultDTO step : removedInspectionSteps) {
            dashboardService.decreaseCallBoardCount(step.getWorkOrder(), step.getBusinessUnit(), step.getStepOrder(), step.getStepOrderSub());
        }
    }

    public List<WoOpStepResultDTO> findOpStepsDifference(List<WoOpStepResultDTO> opStepList1, List<WoOpStepResultDTO> opStepList2) {
        return opStepList1.stream()
                .filter(step1 -> opStepList2.stream().noneMatch(step2 ->
                        step1.getStepOrder() == step2.getStepOrder()
                                && step1.getStepOrderSub() == step2.getStepOrderSub())
                        && isInspectionOpStep(step1.getLaunchExternalType()))
                .toList();
    }

    public List<WoOpStepResultDTO> getFollowingInspectionStepsAfterRemoval(List<WoOpStepResultDTO> removedInspectionSteps, List<WoOpStepResultDTO> opStepsOfCurrentWorkOrder) {
        Set<WoOpStepResultDTO> followingInspectionSteps = new LinkedHashSet<>();
        for (WoOpStepResultDTO removedStep : removedInspectionSteps) {
            for (WoOpStepResultDTO currentStep : opStepsOfCurrentWorkOrder) {
                if (isInspectionOpStep(currentStep.getLaunchExternalType())
                        && (removedStep.getStepOrder() < currentStep.getStepOrder() ||
                        (removedStep.getStepOrder() == currentStep.getStepOrder()
                                && removedStep.getStepOrderSub() < currentStep.getStepOrderSub())))
                {
                    followingInspectionSteps.add(currentStep);
                    break;
                }
            }
        }
        return new ArrayList<>(followingInspectionSteps);
    }

    public RecordLockStatusDTO getRecordLockStatusForPlanUpdate(long planNumber, String businessUnit) {
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(businessUnit);
        ManufacturingPlanDTO manufacturingPlanDTO = manufacturingPlanDAO.getLatestManufacturingPlan(planNumber, businessUnit, businessUnitList);
        RecordLockStatusDTO recordLockStatus = new RecordLockStatusDTO();
        recordLockStatus.setLockedBy(this.userInfo.getLoginId());
        recordLockStatus.setLockSn(planNumber);
        recordLockStatus.setModuleCode("PLAN-UPDATE");
        recordLockStatus.setAdditionalInfo(manufacturingPlanDTO);
        return recordLockStatus;
    }
}

