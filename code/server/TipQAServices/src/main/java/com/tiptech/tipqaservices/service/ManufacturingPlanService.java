// LINT_TAG 1ED2137216CA522002EBF264C9614C7DA871D2855D0BB9D754B36A010B1E92E5
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.ContractDAO;
import com.tiptech.tipqadatamodel.dao.GPlanningTypeDAO;
import com.tiptech.tipqadatamodel.dao.GdProgramToLoginDAO;
import com.tiptech.tipqadatamodel.dao.GdProjectToLoginDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.GManufacturingPlan;
import com.tiptech.tipqadatamodel.domain.GPlanningType;
import com.tiptech.tipqadatamodel.domain.GdProgramToLogin;
import com.tiptech.tipqadatamodel.domain.GdProjectToLogin;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GetContractRequestDTO;
import com.tiptech.tipqadatamodel.dto.ManufacturingPlanDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.DeleteGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.DeleteGdProjectToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeRequestDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeResponseDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeResponseListDTO;
import com.tiptech.tipqaservices.dto.GPlanningTypeUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListRequestDTO;
import com.tiptech.tipqaservices.dto.GdProgramToLoginListResponseDTO;
import com.tiptech.tipqaservices.dto.GdProjectToLoginListRequestDTO;
import com.tiptech.tipqaservices.dto.GdProjectToLoginListResponseDTO;
import com.tiptech.tipqaservices.dto.GetContractListRequestDTO;
import com.tiptech.tipqaservices.dto.ManufacturingPlanQueryListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateGdProgramToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateGdProjectToLoginRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateManufacturingPlanRequestDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateManufacturingPlanResponseDTO;
import java.io.IOException;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ManufacturingPlanService")
@Scope("singleton")
public class ManufacturingPlanService {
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
    private ContractDAO contractDAO;
    
    @Autowired
    private GdProjectToLoginDAO gdProjectToLoginDAO;
    
    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO;
    
    @Autowired
    private QueryService queryService;
    
    @Autowired
    private MemoService memoService;
    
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
                if(defaultPlanningType != null){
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
        response.setContractList(contractDAO.getContractList(request.getProject(), request.getContract(), request.getPriorityRating(), request.getRStatus(), businessUnitList));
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
    
    public SaveUpdateManufacturingPlanResponseDTO saveUpdateManufacturingPlan(SaveUpdateManufacturingPlanRequestDTO request) throws SQLException, InvalidParameterException, IOException {
        SaveUpdateManufacturingPlanResponseDTO response = new SaveUpdateManufacturingPlanResponseDTO();
        GManufacturingPlan manufacturinPlan = request.getManufacturingPlan();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        if(manufacturinPlan != null) {
            if(manufacturinPlan.getgManufacturingPlanPk() == 0) {
                manufacturinPlan.setPlanNumber(manufacturingPlanDAO.getNextManufacturingPlanNumber(userInfo.getBusinessUnit()));
                manufacturinPlan.setAuditRevision(1);
                manufacturinPlan.setPlanRevision(1);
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
            
            //TODO: Need to save AUDIT. Then need to add new save method for Manufacturing Plan
            manufacturingPlanDAO.saveOrUpdate(manufacturinPlan);
            response.setManufacturingPlan(manufacturingPlanDAO.getLatestManufacturingPlan(manufacturinPlan.getPlanNumber(), manufacturinPlan.getBusinessUnit(), businessUnitList));
        }
        
        return response;
    }
    
    public ManufacturingPlanQueryListResponseDTO getManufacturingPlanQueryList(QueryRequestDTO request) throws Throwable {
        ManufacturingPlanQueryListResponseDTO response = new ManufacturingPlanQueryListResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(userInfo.getBusinessUnit());
        QueryOptionsDTO qOptions = queryService.processQuery(request.getQueryType(), request.getConditions());
        List<ManufacturingPlanDTO> manufacturinPlanList = manufacturingPlanDAO.getManufacturingPlanQueryList(qOptions, request.getrStatus(), userInfo.getBusinessUnit(), businessUnitList);
        response.setManufacturingPlanList(manufacturinPlanList);
        return response;
    }
}
