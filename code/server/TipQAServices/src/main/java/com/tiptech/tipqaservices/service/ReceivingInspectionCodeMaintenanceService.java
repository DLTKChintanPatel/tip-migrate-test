// LINT_TAG AF2984A441AFD1E1436F2A7FDE36D3D01B8E1D1D36D69D2FF4BEB9AC7838F664
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DefectLocationDAO;
import com.tiptech.tipqadatamodel.dao.GClassCodeDAO;
import com.tiptech.tipqadatamodel.dao.GInspSkillLevelDAO;
import com.tiptech.tipqadatamodel.dao.GSampleLevelsDAO;
import com.tiptech.tipqadatamodel.dao.GSamplePlanDAO;
import com.tiptech.tipqadatamodel.dao.RiCommCritDAO;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCommCritHist;
import com.tiptech.tipqadatamodel.dto.RiCommonCritUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiCommonCritUsageResponse;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.CriteriaBaseRequestDTO;
import com.tiptech.tipqaservices.dto.RiCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.RiCommonCritQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RiCriteriaDetailDropDownInfoResponseDTO;
import com.tiptech.tipqaservices.dto.SaveDeleteRiCommonCritRequestDTO;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Dhaivat
 */
@Service(value = "ReceivingInspectionCodeMaintenanceService")
@Scope("singleton")
public class ReceivingInspectionCodeMaintenanceService {
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private GInspSkillLevelDAO gInspSkillLevelDAO;
    
    @Autowired
    private DefectLocationDAO defectLocationDAO;
    
    @Autowired
    private GSampleLevelsDAO gSampleLevelsDAO;
    
    @Autowired
    private GSamplePlanDAO gSamplePlanDAO;
    
    @Autowired
    private GClassCodeDAO gClassCodeDAO;
    
        
    @Autowired
    private DateUtils dateUtils;
        
    @Autowired
    private UserInfo userInfo;
    
//    @Autowired
//    private ReceivingDAO receivingDAO;
    
//    @Autowired
//    private UserInfo userInfo;
//    
//    @Autowired
//    private DateUtils dateUtils;
    
    @Autowired
    private RiCommCritDAO riCommCritDAO;
    
    public RiCommonCritListResponseDTO getRiCommonCriteriaQueryResult(RiCommonCritQueryRequestDTO request) {
        RiCommonCritListResponseDTO response = new RiCommonCritListResponseDTO();
        List<String> businessUnitList;
        if(request.isIncludeChildBu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        }
        response.setRiCommCritList(riCommCritDAO.getRiCommonCriteriaList(request.getCritCode(), request.getCritDesc(), request.getClassification(), request.getRevisedDateFrom(), request.getRevisedDateTo(), 
                request.getRevisedBy(), request.getSkillLevel(), request.getAccountabilityType(), businessUnitList));
        return response;
    }
    
    public RiCriteriaDetailDropDownInfoResponseDTO getRiCritDetailDropDownInfo(){
        RiCriteriaDetailDropDownInfoResponseDTO response = new RiCriteriaDetailDropDownInfoResponseDTO();
        List<String> businessUnitList =  businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        response.setClassCodeList(gClassCodeDAO.getClassCodeList(businessUnitList));
        response.setDefectLocationList(defectLocationDAO.getDefectLocations("RI", businessUnitList));
        response.setInspectionLevelList(gSampleLevelsDAO.getInspectionLevelList(userInfo.getBusinessUnit(),"",""));
        response.setMethodList(gSamplePlanDAO.getSamplePlanList(userInfo.getBusinessUnit(), "RI"));
        response.setSkillLevelList(gInspSkillLevelDAO.getInspSkillLevelList("", "", "", "", "", "T", businessUnitList));
        return response;
    }
    
    public SaveDeleteRiCommonCritRequestDTO saveDeleteRiCommonCriteria(SaveDeleteRiCommonCritRequestDTO request) throws Exception {
//        List<String> businessUnitList =  businessUnitService.getBusinessUnitList(request.getBusinessUnit());
//        RiSetup riSetup = receivingDAO.getRiSetup( request.getBusinessUnit() ).getRiSetup();
        RiCommCrit requestData = request.getCritRecord();
        RiCommCrit riCriteria = null;
        long riCriteriaPk = 0;
        RiCommCritHist maxRevCritHist = null;
        if(request.isIsDeleting()){
            riCriteria = riCommCritDAO.getRiCommonCriteria(requestData.getCritCode(), requestData.getBusinessUnit());
            riCommCritDAO.deleteRiCommonCriteria(riCriteria);
        }
        else if(request.isIsUpdating()){
            riCriteria = riCommCritDAO.getRiCommonCriteria(requestData.getCritCode(), requestData.getBusinessUnit());
            if(!isNull(riCriteria)){
                riCriteriaPk = riCriteria.getRiCommCritPk();
                requestData.setCritRev(riCriteria.getCritRev()+1);
            }
            else{
                request.setMessage("RI_COMMON_CRIT_NOT_FOUND");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
        }
        else if(request.isIsCreating()){
            riCriteria = riCommCritDAO.getRiCommonCriteria(requestData.getCritCode(), requestData.getBusinessUnit());
            if(!isNull(riCriteria)){
                request.setMessage("ACTIVE_RI_COMM_CRIT_EXIST");
                request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return request;
            }
            else{
                maxRevCritHist = riCommCritDAO.getRiCommonCriteriaHistRecord(requestData.getCritCode(), requestData.getBusinessUnit());
                if(!isNull(maxRevCritHist)){
                    request.setMessage("DEACTIVE_RI_COMM_CRIT_EXIST");
                    request.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                    org.springframework.beans.BeanUtils.copyProperties(maxRevCritHist, riCriteria, PropertyHelper.getNullPropertyNames(maxRevCritHist));
                    request.setCritRecord(riCriteria);
                    return request;
                }
            }
            riCriteria = new RiCommCrit();
        }
        
        if(riCriteria != null && isNullorEmpty(request.getMessage()) && !request.isIsDeleting()){
            // TODO: Validate the data based on requirements
            org.springframework.beans.BeanUtils.copyProperties(requestData, riCriteria, PropertyHelper.getNullPropertyNames(requestData));
            
//            if ( request.isIsCreating() ) {
//                // perform validations
//                String message = validateIpCriteria( ipCriteria, ipSetup, true, request.getUserAcceptedWarnings() );
//                if ( StringUtils.isNotEmpty( message ) ) {
//                    request.setMessage( message );
//                    return request;
//                }
//            }
//            this.initializeOrUpdateIpCrit(request, ipCriteria, ipSetup);
            if(riCriteriaPk != 0){
                riCriteria.setRiCommCritPk(riCriteriaPk);
            }
            
//            if(!isNull(riCriteria.getIsInstTextRevised()) && riCriteria.getIsInstTextRevised().equals("T")){
//                long instMtsn = receivingInspectionService.saveMemoText(riCriteria.getInstText(), riCriteria.getBusinessUnit(), riCriteria.getInstMtsn());
//                riCriteria.setInstMtsn(instMtsn);
//            }
            
//            if(!isNull(riCriteria.getIsReviewTextRevised()) && riCriteria.getIsReviewTextRevised().equals("T")){
//                long reviewMtsn = this.saveMemoText(ipCriteria.getReviewText(), ipCriteria.getBusinessUnit(), ipCriteria.getReviewCommentsMtsn());
//                ipCriteria.setReviewCommentsMtsn(reviewMtsn);
//            }
           
            
            riCriteria.setCritDate(dateUtils.getCurrentDBDate());
            riCriteria.setWhoModified(userInfo.getLoginId());
            if(request.isIsCreating()){
                riCriteria.setCritRev(new Long(1));
                riCommCritDAO.saveRiCommonCriteriaAndHist(riCriteria, true);
            }
            else if(request.isIsUpdating()){
                if(!isNull(riCriteria.getIsApprovedByModified()) && riCriteria.getIsApprovedByModified().equals("T")){
                    riCriteria.setDateApproved(dateUtils.getCurrentDBDate());
                    riCriteria.setCritStatus("A");
                    riCriteria.setIsApprovedByModified("F");
                }
//                if(!isNull(ipCriteria.getIsCompletedByModified()) && ipCriteria.getIsCompletedByModified().equals("T")){
//                    ipCriteria.setDateCompleted(dateUtils.getCurrentDBDate());
//                    ipCriteria.setCritStatus("W");
//                    ipCriteria.setIsCompletedByModified("F");
//                }
                riCommCritDAO.saveRiCommonCriteriaAndHist(riCriteria, false);
            }
         //   riCriteria.setIsInstTextRevised("F");
            
            request.setCritRecord(riCriteria);
        }
        
        return request;   
    }
    
    public RiCommonCritUsageListResponseDTO getRiCommonCriteriaUsageList(CriteriaBaseRequestDTO request){
        RiCommonCritUsageListResponseDTO response = new RiCommonCritUsageListResponseDTO();
        List<RiCommonCritUsageResponse> resultList = new ArrayList<>();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        List<Object[]> objectArrayList =  riCommCritDAO.getCommonCritUsageList(request.getCritCode(), businessUnitList);
        for(Object[] record: objectArrayList){
            RiCommonCritUsageResponse element = new RiCommonCritUsageResponse();
            element.setCritType((String)record[0]);
            element.setCritCode((String)record[1]);
            element.setDescription((String)record[3]);
            element.setDsiplayOrder(record[4] != null ?((Number)record[4]).longValue() : null);
            element.setBusinessUnit((String)record[5]);
            element.setWarehouse((String)record[6]);
            switch(element.getCritType()){
                case "C":
                    element.setCommodityCode((String)record[2]);
                    break;
                case "P":
                    element.setPartGroup((String)record[2]);
                    break;
                case "Q":
                    element.setClauseId((String)record[2]);
                    break;
                default:
                        throw new IllegalStateException( "Unsupported crit tyoe :" + element.getCritType() );
            }
            resultList.add(element);
        }
        
        response.setCommonCritUsageList(resultList);
        return response;
    }
    
    public RiCommonCritListResponseDTO getRiCommCritHistoryList(CriteriaBaseRequestDTO request) throws Exception {
        RiCommonCritListResponseDTO response = new RiCommonCritListResponseDTO();
        List<RiCommCritHist> historyList = riCommCritDAO.getRiCommonCriteriaHistoryList(request.getCritCode(), request.getBusinessUnit());
        response.setRiCommCritHistList(historyList);
        return response;
    }
    
}
