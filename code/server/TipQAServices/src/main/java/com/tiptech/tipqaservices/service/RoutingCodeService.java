// LINT_TAG DBA8662A91D4B8F08987EEF2C3C64FDE3E0B2BDC42EA2DB1E8D70A20BE148271
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GHostRouteCodeDAO;
import com.tiptech.tipqadatamodel.dao.GHostRouteOperationStepsDAO;
import com.tiptech.tipqadatamodel.dao.GRouteCodeDAO;
import com.tiptech.tipqadatamodel.dao.GRouteOperationStepsDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.WorkCenterDAO;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GRouteCode;
import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.GWorkCenter;
import com.tiptech.tipqadatamodel.domain.GHostRouteCode;
import com.tiptech.tipqadatamodel.domain.GHostRouteOperationSteps;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RoutingDataRequestDTO;
import com.tiptech.tipqadatamodel.dto.RoutingListDTO;
import com.tiptech.tipqadatamodel.dto.RoutingListRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import com.tiptech.tipqaservices.dto.RoutingAuditListResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingDataResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingListResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingOpRequestDTO;
import com.tiptech.tipqaservices.dto.RoutingOpResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingStepRelationResponseDTO;
import com.tiptech.tipqaservices.dto.RoutingUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RoutingUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.SaveUpdateManufacturingPlanResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.math.BigDecimal;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

/**
 *
 * @author rs
 */

@Service(value = "RoutingCodeService")
public class RoutingCodeService {
    
    @Autowired 
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private GRouteCodeDAO routeCodeDAO;
    
    @Autowired
    private OperationDAO operationDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private ManufacturingPlanService manufacturingPlanService;
    
    @Autowired
    private WorkCenterDAO workCenterDAO;

    @Autowired
    private GSetupDAO gSetupDAO;

    // TFS-2093935-JMW-0007.13: DAOs for outbound routing records
    @Autowired
    private GHostRouteCodeDAO gHostRouteCodeDAO;

    @Autowired
    private GHostRouteOperationStepsDAO gHostRouteOperationStepsDAO;

    // TFS-2093935-JMW-0007.21: DAO for deleting source operation steps with transtat='D'
    @Autowired
    private GRouteOperationStepsDAO gRouteOperationStepsDAO;

   public RoutingListResponseDTO getRoutingList(RoutingListRequestDTO req){
       RoutingListResponseDTO response = new RoutingListResponseDTO();
       List<String> businessUnitList;
       if(req.getQueryLbu()) {
           businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits( req.getBusinessUnit() );
       } else {
           businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
       }
       int max = 0;
       int maxplus = 0;
       if (req.isAllowMaxRecordsLimit()) {
           GSetup setup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);
           max = (int) setup.getMaxRecordCount();
           if (max > 0) {
               maxplus = max + 1;
           }
       }
       List<RoutingListDTO> routingList = routeCodeDAO.getRouteCodeQuery(req, businessUnitList, maxplus);
       if (req.isAllowMaxRecordsLimit() && routingList != null && max > 0 && routingList.size() > max) {
           response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
           response.setMessage("RESULT_EXCEEDED_MAX_RECORD_COUNT");
           routingList.subList(max, routingList.size()).clear();
       }
       response.setRouteList(routingList);
       return response;
   }

    public RoutingListResponseDTO getRoutingListWithPagination(RoutingListRequestDTO req){
        RoutingListResponseDTO response = new RoutingListResponseDTO();
        List<String> businessUnitList;
        if(req.getQueryLbu()) {
            businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits( req.getBusinessUnit() );
        } else {
            businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
        }

        String loginId = userInfo.getLoginId();
        Map<Long, List<RoutingListDTO>> resultMap = routeCodeDAO.getRouteCodeQueryWithPagination(req, businessUnitList, loginId);
        
        Long totalCount = 0L;
        List<RoutingListDTO> routingList = new ArrayList<>();
        if(!resultMap.isEmpty()){
            Map.Entry<Long, List<RoutingListDTO>> entry = resultMap.entrySet().iterator().next();
            
            totalCount = entry.getKey();
            routingList = entry.getValue();
        }
        
        response.setRouteList(routingList);
        if(req.getRequireTotalCount() != null && req.getRequireTotalCount()) {
            response.setTotalCount(totalCount);
        }
        return response;
    }
   
    public RoutingAuditListResponseDTO getRoutingAuditList(RoutingListRequestDTO req){
       RoutingAuditListResponseDTO response = new RoutingAuditListResponseDTO();
       List<String> businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
       response.setRouteCodeList(routeCodeDAO.getRouteCodeAuditList(req.getRouteCode(), req.getRoutingSequenceId(), businessUnitList,
               req.getRoutingNumber(), req.getRoutingRevision(), req.getAlternate(), req.getPlanNumber(), req.getPlanRevision()));
       return response;
   }
   
    public RoutingDataResponseDTO getRoutingData(RoutingDataRequestDTO req){
       RoutingDataResponseDTO response = new RoutingDataResponseDTO();
       List<String> businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
       GRouteCode gRouteCode = null;
       if (!Long.valueOf(0L).equals(req.getPlanNumber()) && !Long.valueOf(0L).equals(req.getPlanRevision())) {
           gRouteCode = routeCodeDAO.getRouteCodeDetail(req.getRouteCode(), req.getAuditTrailRevision(), req.getRoutingSequenceId(),
                   businessUnitList, req.getrStatus(), req.getPlanNumber(), req.getPlanRevision(), req.getRoutingRevision(), req.getAlternate());
       }
       else if(!req.getIgnoreRouteRev()){
           gRouteCode = routeCodeDAO.getRouteCodeDetail(req.getRouteCode(), req.getAuditTrailRevision(), req.getRoutingSequenceId(),
                   businessUnitList, req.getrStatus(), req.getRouteNumber(), req.getRoutingRevision(), req.getAlternate());
       }
       else {
           gRouteCode = routeCodeDAO.getRouteCode(
                   req.getRouteCode(),
                   businessUnitList, req.getRoutingSequenceId(),
                   req.getRouteNumber(),
                   req.getPlanNumber(),
                   req.getPlanRevision(),
                   req.getRoutingRevision(),
                   req.getAlternate(),
                   req.getrStatus());
       }
       response.setRouteCode(gRouteCode);
       if(gRouteCode != null) {
           List<String> buForRoutings = new ArrayList<>();
           buForRoutings.add(gRouteCode.getBusinessUnit());
           List<GRouteOperationSteps> operationSteps = routeCodeDAO.getRouteOperationDetail(req.getRouteCode(), gRouteCode.getAuditTrailRevision(), req.getRoutingSequenceId(), businessUnitList, gRouteCode.getRouteNumber(),
                   gRouteCode.getPlanNumber(), gRouteCode.getPlanRevision(), gRouteCode.getRoutingRevision(), gRouteCode.getAlternate(), req.getLaunchExternalTypeList());

           sortOperationStepsBasedOnStepOrderAndStepOrderSub(operationSteps);
           for(GRouteOperationSteps opstep : operationSteps){
               if(!StringHelper.isNullorEmpty(opstep.getWorkCenter())){
                   GWorkCenter wc = workCenterDAO.getWorkCenter(opstep.getWorkCenter(), businessUnitList);
                   if(!isNull(wc)){
                       opstep.setWorkCenterDesc(wc.getWcDesc());
                   }
               }
               if(!StringHelper.isNullorEmpty(opstep.getOperationCode())){
                   GOperation op = operationDAO.getOperationByHist(opstep.getGOperationHistPk());
//                   GOperation op = operationDAO.getOperationByRev(opstep.getOperationCode(), businessUnitList, opstep.getPlanNumber(), opstep.getPlanRevision(), opstep.getOpcodeRevision());
//                   if(isNull(op) || op.getGOperationPk() == 0) {
//                       op = operationDAO.getOperationByRev(opstep.getOperationCode(), businessUnitList, 0L, 0L, opstep.getOpcodeRevision());
//                       if(isNull(op) || op.getCommonOperation() == null || "F".equals(op.getCommonOperation())) {
//                           op = null;
//                       }
//                   }
                   if(!isNull(op)){
                       opstep.setOperationDesc(op.getOperationDesc());
                       opstep.setCommonOperation(op.getCommonOperation());
                   }
               }
               if (isNull(opstep.getOperationHours())) {
                   opstep.setOperationHours(BigDecimal.ZERO);
               }
           }
           // TFS-2093935-JMW-0007.13: Enrich transtat from G_HOST_ROUTE_OPERATION_STEPS (transtat is non-DB on G_ROUTE_OPERATION_STEPS)
           enrichTranstatFromHostTable(operationSteps, gRouteCode.getBusinessUnit(), req.getRouteCode(),
                   req.getRoutingSequenceId(), gRouteCode.getRouteNumber(), gRouteCode.getRoutingRevision());
           response.setOperationSteps(operationSteps);  
       }
       return response;
   }

   public void sortOperationStepsBasedOnStepOrderAndStepOrderSub(List<GRouteOperationSteps> operationSteps) {
       Collections.sort(operationSteps, (step1, step2) -> {
           int comparison;
           comparison = Long.compare(step1.getStepOrder(), step2.getStepOrder());
           if (comparison == 0) {
               comparison = Long.compare(step1.getStepOrderSub(), step2.getStepOrderSub());
           }
           return comparison;
       });
   }
   
   public RoutingUpdateResponseDTO createSaveRoutingData(RoutingUpdateRequestDTO req) throws SQLException, InvalidParameterException, IOException{
       RoutingUpdateResponseDTO response = new RoutingUpdateResponseDTO();
       
       Date now = dateUtils.getCurrentUTCDate();
       List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList( req.getBusinessUnit() );
       
       if(req.isIsNew()){
            GRouteCode routeNew = req.getRouteCode();
            GRouteCode activeRouteCode = routeCodeDAO.getRouteCode(routeNew.getRouteCode(), businessUnitList, routeNew.getRoutingSequenceId(), 
                    routeNew.getRouteNumber(), routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getRoutingRevision(),
                    routeNew.getAlternate());
            
            if(activeRouteCode != null){
               response.setMessage("DUPLICATE_ROUTING"); 
            }else{
                GRouteCode inActiveRouteCode = routeCodeDAO.getInactiveRouteCodeWithMaxRevision(routeNew.getRouteCode(), businessUnitList, routeNew.getRoutingSequenceId(), 
                    routeNew.getRouteNumber(), routeNew.getRoutingRevision(), routeNew.getAlternate());
                
                if(inActiveRouteCode != null){
                    GRouteCode historyCode = routeCodeDAO.getRouteCodeDetail(inActiveRouteCode.getRouteCode(),
                            inActiveRouteCode.getAuditTrailRevision(), inActiveRouteCode.getRoutingSequenceId(), 
                            businessUnitList, "I", inActiveRouteCode.getRouteNumber(), inActiveRouteCode.getRoutingRevision(), 
                            inActiveRouteCode.getAlternate());
                    response.setRouteCode(historyCode);
                    response.setMessage("ROUTING_HISTORY_EXISTS");
                }
            }

            if(StringHelper.isNullorEmpty(response.getMessage())){
                if(routeNew.getPlanNumber() != 0) {
                    SaveUpdateManufacturingPlanResponseDTO savePlanResp = manufacturingPlanService.updatePlanFromNewRoute(routeNew, businessUnitList);
                    if (savePlanResp.hasMessage()) {
                        response.setMessage(savePlanResp.getMessage());
                        return response;
                    } else {
                        response.setUpdatedPlan(savePlanResp.getManufacturingPlan());
                    }
                }
                routeNew.setDateModified(now);
                routeNew.setWhoModified(userInfo.getLoginId());
                routeNew.setRStatus("A");
                routeCodeDAO.saveOrUpdateRouteCode(routeNew, true);

                List<GRouteOperationSteps> opSteps = req.getOperationSteps();
                if(opSteps != null && opSteps.size() > 0){
                    for(GRouteOperationSteps op : opSteps){
                        op.setRouteCode(routeNew.getRouteCode());
                        op.setAuditTrailRevision(routeNew.getAuditTrailRevision());
                        op.setBusinessUnit(routeNew.getBusinessUnit());
                        op.setRouteNumber(routeNew.getRouteNumber());
                        op.setRoutingSequenceId(routeNew.getRoutingSequenceId());
                        op.setRoutingRevision(routeNew.getRoutingRevision());
                        op.setAlternate(routeNew.getAlternate());
                        routeCodeDAO.saveOrUpdateRouteCodeOpStep(op, true);
                    }
                }

                // TFS-2093935-JMW-0007.13: Generate outbound records after successful Apply (NEW route)
                // TFS-2093935-JMW-0012.06: Check hostOrganization populated for copy routing
                // TFS-2093935-JMW-0012.07: Do not generate if hostOrganization not populated
                if (isHostOrganizationPopulated(routeNew)) {
                    processOutboundRouting(routeNew, opSteps);
                }

                // TFS-2093935-JMW-0007.21: Delete rows with transtat='D' after successful Apply
                if (opSteps != null) {
                    for(GRouteOperationSteps op : opSteps){
                        if ("D".equals(op.getTranstat())) {
                            gRouteOperationStepsDAO.deleteGRouteOperationSteps(op.getGRouteOperationStepsPk());
                            java.util.logging.Logger.getLogger(getClass().getName()).info(
                                "TFS-2093935-JMW-0007.21: Deleted G_ROUTE_OPERATION_STEPS row with PK=" +
                                op.getGRouteOperationStepsPk() + ", transtat='D'"
                            );
                        }
                    }
                }

                // TFS-2093935-JMW-0005.25: Fetch and set response AFTER successful outbound generation
                // This ensures transtat is cleared only upon successful outbound record creation
                businessUnitList = new ArrayList<>();
                businessUnitList.add(routeNew.getBusinessUnit());
                response.setRouteCode(routeCodeDAO.getRouteCodeDetail(routeNew.getRouteCode(), routeNew.getAuditTrailRevision(), routeNew.getRoutingSequenceId(), businessUnitList, "A", routeNew.getRouteNumber(),
                        routeNew.getRoutingRevision(), routeNew.getAlternate()));
                List<GRouteOperationSteps> operationSteps = routeCodeDAO.getRouteOperationDetail(routeNew.getRouteCode(), routeNew.getAuditTrailRevision(), routeNew.getRoutingSequenceId(), businessUnitList, routeNew.getRouteNumber(),
                        routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getRoutingRevision(), routeNew.getAlternate());
                sortOperationStepsBasedOnStepOrderAndStepOrderSub(operationSteps);
                enrichTranstatFromHostTable(operationSteps, routeNew.getBusinessUnit(), routeNew.getRouteCode(),
                        routeNew.getRoutingSequenceId(), routeNew.getRouteNumber(), routeNew.getRoutingRevision());
                response.setOperationSteps(operationSteps);
            }

       }else{
            businessUnitList = new ArrayList<>();
            GRouteCode routeNew = req.getRouteCode();
            businessUnitList.add(routeNew.getBusinessUnit());
            GRouteCode routeOld;
            if (routeNew.getPlanNumber() == 0) {
                routeOld = routeCodeDAO.getRouteCodeDetail(routeNew.getRouteCode(), routeNew.getAuditTrailRevision(), routeNew.getRoutingSequenceId(), businessUnitList, "A",
                        routeNew.getRouteNumber(), routeNew.getRoutingRevision(), routeNew.getAlternate());
            } else {
                routeOld = routeCodeDAO.getRouteCodeDetail(routeNew.getRouteCode(), routeNew.getAuditTrailRevision(), routeNew.getRoutingSequenceId(), businessUnitList, "A",
                        routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getRoutingRevision(), routeNew.getAlternate());
            }
           
            if (routeOld.getPlanNumber() != 0) {
               SaveUpdateManufacturingPlanResponseDTO savePlanResp = manufacturingPlanService.updatePlanFromUpdatedRoute(routeOld, businessUnitList);
               if (savePlanResp.hasMessage()) {
                   response.setMessage(savePlanResp.getMessage());
                   return response;
               } else {
                   response.setUpdatedPlan(savePlanResp.getManufacturingPlan());
               }
           }
           
           routeOld.setRStatus("I");
           routeCodeDAO.saveOrUpdateRouteCode(routeOld, false);
           
           routeNew.setWhoModified(userInfo.getLoginId());
           routeNew.setDateModified(now);
           routeNew.setAuditTrailRevision(routeNew.getAuditTrailRevision()+1);
           routeCodeDAO.saveOrUpdateRouteCode(routeNew, true);
           
           List<GRouteOperationSteps> opSteps = req.getOperationSteps();
           for(GRouteOperationSteps op : opSteps){
               op.setAuditTrailRevision(routeNew.getAuditTrailRevision());
               op.setRouteCode(routeNew.getRouteCode());
               op.setRouteNumber(routeNew.getRouteNumber());
               op.setRoutingSequenceId(routeNew.getRoutingSequenceId());
               op.setBusinessUnit(routeNew.getBusinessUnit());
               op.setRoutingRevision(routeNew.getRoutingRevision());
               op.setAlternate(routeNew.getAlternate());
               routeCodeDAO.saveOrUpdateRouteCodeOpStep(op, true);
           }

           // TFS-2093935-JMW-0007.13: Generate outbound records after successful Apply (UPDATE route)
           // TFS-2093935-JMW-0012.06: Check hostOrganization populated
           // TFS-2093935-JMW-0012.07: Do not generate if hostOrganization not populated
           if (isHostOrganizationPopulated(routeNew)) {
               processOutboundRouting(routeNew, opSteps);
           }

           // TFS-2093935-JMW-0007.21: Delete rows with transtat='D' after successful Apply
           for(GRouteOperationSteps op : opSteps){
               if ("D".equals(op.getTranstat())) {
                   gRouteOperationStepsDAO.deleteGRouteOperationSteps(op.getGRouteOperationStepsPk());
                   java.util.logging.Logger.getLogger(getClass().getName()).info(
                       "TFS-2093935-JMW-0007.21: Deleted G_ROUTE_OPERATION_STEPS row with PK=" +
                       op.getGRouteOperationStepsPk() + ", transtat='D'"
                   );
               }
           }

           // TFS-2093935-JMW-0005.25: Fetch and set response AFTER successful outbound generation
           // This ensures transtat is cleared only upon successful outbound record creation
           response.setRouteCode(routeCodeDAO.getRouteCodeDetail(routeNew.getRouteCode(), routeNew.getAuditTrailRevision(), routeNew.getRoutingSequenceId(), businessUnitList, "A",
                   routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getRoutingRevision(), routeNew.getAlternate()));
           List<GRouteOperationSteps> operationSteps = routeCodeDAO.getRouteOperationDetail(routeNew.getRouteCode(), routeNew.getAuditTrailRevision(), routeNew.getRoutingSequenceId(), businessUnitList, routeNew.getRouteNumber(),
                   routeNew.getPlanNumber(), routeNew.getPlanRevision(), routeNew.getRoutingRevision(), routeNew.getAlternate());
           enrichTranstatFromHostTable(operationSteps, routeNew.getBusinessUnit(), routeNew.getRouteCode(),
                   routeNew.getRoutingSequenceId(), routeNew.getRouteNumber(), routeNew.getRoutingRevision());
           response.setOperationSteps(operationSteps);
       }

       return response;
   }
   
   public BaseDTO deleteRoutingData(RoutingDataRequestDTO req){
        BaseDTO response = new BaseDTO();
        List<String> businessUnitList = new ArrayList<>();
        businessUnitList.add( req.getBusinessUnit() );
        GRouteCode route = routeCodeDAO.getRouteCodeDetail(req.getRouteCode(), req.getAuditTrailRevision(), req.getRoutingSequenceId(), businessUnitList, "A",
                req.getPlanNumber(), req.getPlanRevision(), req.getRoutingRevision(), req.getAlternate());
        route.setRStatus("I");
        routeCodeDAO.saveOrUpdateRouteCode(route, false);
        return response;
   }

   @Transactional
   public RoutingOpResponseDTO getAllRoutingOpCodes(BaseRequestDTO req) {
       RoutingOpResponseDTO response = new RoutingOpResponseDTO();
       
       List<String> businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
       
       OperationCodeQueryRequestDTO opCodeReq = new OperationCodeQueryRequestDTO();
       opCodeReq.setBusinessUnit(req.getBusinessUnit());
       
       List<GOperation> operationList = operationDAO.getOperationCodes(opCodeReq, businessUnitList);
       response.setOperationList(operationList);
       return response;
   }
   
   public RoutingOpResponseDTO getRoutingOpCodes(RoutingOpRequestDTO req){
       RoutingOpResponseDTO response = new RoutingOpResponseDTO();
       
       List<String> businessUnitList = businessUnitService.getBusinessUnitList( req.getBusinessUnit() );
       
       OperationCodeQueryRequestDTO opCodeReq = new OperationCodeQueryRequestDTO();
       opCodeReq.setBusinessUnit(req.getBusinessUnit());
       
       List<GOperation> operationList = operationDAO.getOperationCodes(opCodeReq, businessUnitList);
       List<GOperation> operationListResponse = new ArrayList<GOperation>();

       if(req.getPlanNumber() > 0 && req.getPlanRevision() > 0) {
           List<GOperation> newOperationList = operationList.stream().filter(item ->
                   (req.getPlanNumber().equals(item.getPlanNumber()) &&
                           req.getPlanRevision().equals(item.getPlanRevision()))).collect(Collectors.toList());
           List<GOperation> operationListWithNoPlanDetails = operationList.stream().filter(item ->
                   (item.getPlanNumber() == 0 &&
                           item.getPlanRevision() == 0)).collect(Collectors.toList());
           List<String> sList = new ArrayList<>();
           newOperationList.forEach(operation -> {
               sList.add(operation.getOperationCode());
           });

           operationListWithNoPlanDetails.forEach(operation -> {
               if(!sList.contains(operation.getOperationCode())) {
                   newOperationList.add(operation);
                   sList.add(operation.getOperationCode());
               }
           });

           operationList.forEach(operation -> {
               if(!sList.contains(operation.getOperationCode())) {
                   newOperationList.add(operation);
                   sList.add(operation.getOperationCode());
               }
           });
           operationList = newOperationList;

       }else {
           operationList = operationList.stream().filter(item -> (item.getPlanNumber() == 0)).collect(Collectors.toList());
       }
       

       for(GOperation gOp : operationList){
//           GOperationExt ext = operationDAO.getOperationCodeExtensionByRev(gOp.getOperationCode(), gOp.getBusinessUnit(), gOp.getPlanNumber(), gOp.getPlanRevision(), gOp.getRevision());
//           if(ext != null) {
//               BeanUtils.copyProperties(ext, gOp, "GOperationPk");
//           }
           operationListResponse.add(gOp);
       }

       response.setOperationList(operationListResponse);
       
       return response;
   }
   
   public RoutingUpdateResponseDTO reactivateRouting(RoutingUpdateRequestDTO req) throws SQLException{
       RoutingUpdateResponseDTO response = new RoutingUpdateResponseDTO();
       Date now = dateUtils.getCurrentUTCDate();
       List<String> businessUnitList = new ArrayList<>();
       businessUnitList.add( req.getBusinessUnit() );
       
       List<GRouteOperationSteps> operationList = routeCodeDAO.getRouteOperationDetail(req.getRouteCode().getRouteCode(), req.getRouteCode().getAuditTrailRevision(), req.getRouteCode().getRoutingSequenceId(), businessUnitList, req.getRouteCode().getRouteNumber(),
               req.getRouteCode().getPlanNumber(), req.getRouteCode().getPlanRevision(), req.getRouteCode().getRoutingRevision(), req.getRouteCode().getAlternate());

       GRouteCode routeOld = routeCodeDAO.getRouteCodeDetail(req.getRouteCode().getRouteCode(), req.getRouteCode().getAuditTrailRevision(), req.getRouteCode().getRoutingSequenceId(), businessUnitList, "I",
               req.getRouteCode().getPlanNumber(), req.getRouteCode().getPlanRevision(), req.getRouteCode().getRoutingRevision(), req.getRouteCode().getAlternate());
       routeOld.setWhoModified(req.getRouteCode().getWhoModified());
       routeOld.setRStatus("A");
       routeOld.setDateModified(now);
       routeOld.setAuditTrailRevision(routeOld.getAuditTrailRevision()+1);
       if(req.getRouteCode() != null){
           routeOld.setPlanNumber(req.getRouteCode().getPlanNumber());
           routeOld.setPlanRevision(req.getRouteCode().getPlanRevision());
       }
       
       routeCodeDAO.saveOrUpdateRouteCode(routeOld, true);
       
       for(GRouteOperationSteps op : operationList){
            op.setAuditTrailRevision(routeOld.getAuditTrailRevision());
            op.setRouteCode(routeOld.getRouteCode());
            op.setRouteNumber(routeOld.getRouteNumber());
            op.setRoutingRevision(routeOld.getRoutingRevision());
            op.setAlternate(routeOld.getAlternate());

            routeCodeDAO.saveOrUpdateRouteCodeOpStep(op, false);
        }
       
        response.setRouteCode(routeCodeDAO.getRouteCodeDetail(routeOld.getRouteCode(), routeOld.getAuditTrailRevision(), routeOld.getRoutingSequenceId(), businessUnitList, "A",
                routeOld.getPlanNumber(), routeOld.getPlanRevision(), req.getRouteCode().getRoutingRevision(), req.getRouteCode().getAlternate()));
        response.setOperationSteps(routeCodeDAO.getRouteOperationDetail(routeOld.getRouteCode(), routeOld.getAuditTrailRevision(), routeOld.getRoutingSequenceId(), businessUnitList, routeOld.getRouteNumber(),
                routeOld.getPlanNumber(), routeOld.getPlanRevision(), routeOld.getRoutingRevision(), routeOld.getAlternate()));
 
       return response;
   }
   
   public RoutingStepRelationResponseDTO getRoutingStepRelation(RoutingDataRequestDTO req, boolean fromPlanSpecific){
       RoutingStepRelationResponseDTO response = new RoutingStepRelationResponseDTO();
       List<String> businessUnitList = new ArrayList<>();
       businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
       GRouteCode routeCodeObj;
       if(fromPlanSpecific) {
           routeCodeObj = routeCodeDAO.getLatestRouteCodeByManufacturingPlan(req.getPlanNumber(), req.getPlanRevision(), businessUnitList, "A");
       } else {
           routeCodeObj = routeCodeDAO.getRouteCode(req.getRouteCode(), businessUnitList, req.getRoutingSequenceId(), req.getRouteNumber(),
                   req.getPlanNumber(), req.getPlanRevision(), req.getAlternate());
       }
       List<GRouteOperationSteps> gOperationSteps = new ArrayList<>();
       if(!isNull(routeCodeObj)){
           gOperationSteps.addAll(routeCodeDAO.getRouteOperationDetail(req.getRouteCode(), routeCodeObj.getAuditTrailRevision(), req.getRoutingSequenceId(), businessUnitList, routeCodeObj.getRouteNumber(),
                   routeCodeObj.getPlanNumber(), routeCodeObj.getPlanRevision(), routeCodeObj.getRoutingRevision(), routeCodeObj.getAlternate()));
           for(GRouteOperationSteps opstep : gOperationSteps){
               if(!StringHelper.isNullorEmpty(opstep.getOperationCode())){
                   GOperation op = operationDAO.getOperationByHist(opstep.getGOperationHistPk());
//                   GOperation op = operationDAO.getOperationByRev(opstep.getOperationCode(), businessUnitList, opstep.getPlanNumber(), opstep.getPlanRevision(), opstep.getOpcodeRevision());
                   if(!isNull(op)){
                       opstep.setOperationDesc(op.getOperationDesc());
                   }
               }
           }
           response.setgRouteCode(routeCodeObj);
       }
       response.setOperationSteps(gOperationSteps);
       return response;
   }
   
    public GRouteCode getSaveObjectListForApplyRouteUpdates(RoutingUpdateRequestDTO req, List<Object> saveObjectList, List<GRouteOperationSteps> operationSteps, boolean cloneRouteCode) throws SQLException {
        Date now = dateUtils.getCurrentUTCDate();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        
         GRouteCode routeRelatedToUpdatingPlan = routeCodeDAO.getLatestRouteCode(
                req.getRouteCode().getRouteCode(),
                req.getRouteCode().getRouteNumber(),
                businessUnitList,
                req.getRouteCode().getRoutingSequenceId(),
                req.getRouteCode().getPlanNumber(),
                req.getRouteCode().getPlanRevision(), 
                req.getRouteCode().getRoutingRevision(), 
                req.getRouteCode().getAlternate());
        
        if (routeRelatedToUpdatingPlan != null) {
            cloneRouteCode = false;
        }
        
        GRouteCode routeNew = req.getRouteCode();
        routeNew.setDateModified(now);
        if(cloneRouteCode) {
            routeNew.setAuditTrailRevision(1);
        } else if (routeRelatedToUpdatingPlan != null) {
            routeRelatedToUpdatingPlan.setRStatus("I");
            saveObjectList.add(routeRelatedToUpdatingPlan);
            routeNew.setAuditTrailRevision(routeRelatedToUpdatingPlan.getAuditTrailRevision() + 1);
        }
        routeNew.setBusinessUnit(req.getBusinessUnit());
        routeNew.setGRouteCodePk(0);
        saveObjectList.add(routeNew);

        List<GRouteOperationSteps> opSteps = req.getOperationSteps();
        for (GRouteOperationSteps op : opSteps) {
            op.setAuditTrailRevision(routeNew.getAuditTrailRevision());
            op.setRouteCode(routeNew.getRouteCode());
            op.setRouteNumber(routeNew.getRouteNumber());
            op.setRoutingSequenceId(routeNew.getRoutingSequenceId());
            op.setRoutingRevision(routeNew.getRoutingRevision());
            op.setAlternate(routeNew.getAlternate());
            op.setBusinessUnit(req.getBusinessUnit());
            op.setGRouteOperationStepsPk(0);
            operationSteps.add(op);
        }
        return routeNew;
    }

    public List<GRouteOperationSteps> getOperationStepsForRoute(GRouteCode routeCode) {
        return routeCodeDAO.getRouteOperationDetail(routeCode.getRouteCode(),
                routeCode.getAuditTrailRevision(),
                routeCode.getRoutingSequenceId(),
                businessUnitService.getBusinessUnitList(routeCode.getBusinessUnit()),
                routeCode.getRouteNumber(),
                routeCode.getPlanNumber(),
                routeCode.getPlanRevision(),
                routeCode.getRoutingRevision(),
                routeCode.getAlternate());
    }

    /**
     * TFS-2093935-JMW-0007.13: Enriches transtat on response operation steps from G_HOST_ROUTE_OPERATION_STEPS.
     * Used by getRoutingData where no in-memory request steps are available.
     * Matches on stepOrder + stepOrderSub + operationCode; uses the most recent host record per step.
     */
    private void enrichTranstatFromHostTable(List<GRouteOperationSteps> operationSteps,
                                             String businessUnit, String routeCode,
                                             long routingSequenceId, long routeNumber,
                                             String routingRevision) {
        if (operationSteps == null || operationSteps.isEmpty()) {
            return;
        }
        List<GHostRouteOperationSteps> hostSteps = gHostRouteOperationStepsDAO.findOutboundRecordsByRoute(
                businessUnit, routeCode, routingSequenceId, routeNumber, routingRevision);
        if (hostSteps == null || hostSteps.isEmpty()) {
            return;
        }
        for (GRouteOperationSteps responseStep : operationSteps) {
            for (GHostRouteOperationSteps hostStep : hostSteps) {
                if (responseStep.getStepOrder() == hostStep.getStepOrder()
                        && responseStep.getStepOrderSub() == hostStep.getStepOrderSub()
                        && responseStep.getOperationCode() != null
                        && responseStep.getOperationCode().equals(hostStep.getOperationCode())) {
                    responseStep.setTranstat(hostStep.getTranstat());
                    break;
                }
            }
        }
    }

    /**
     * TFS-2093935-JMW-0007.13: Process outbound routing records for host-managed routings
     * Generates G_HOST_ROUTE_CODE and G_HOST_ROUTE_OPERATION_STEPS records
     * ONLY for records where fromHost='T' AND transtat IN ('A','D','U')
     */
    private void processOutboundRouting(com.tiptech.tipqadatamodel.domain.GRouteCode routeCode,
                                        java.util.List<com.tiptech.tipqadatamodel.domain.GRouteOperationSteps> opSteps) {
        // Generate header record
        processOutboundRouteHeader(routeCode);

        // Generate operation step reLetcords for fromHost='T' rows with transtat IN ('A','D','U')
        if (opSteps != null && !opSteps.isEmpty()) {
            processOutboundOperationSteps(opSteps, routeCode);
        }
    }

    /**
     * TFS-2093935-JMW-0012.06: Check if hostOrganization is populated
     * TFS-2093935-JMW-0012.07: Used to determine if outbound records should be generated
     * Check both hostManaged='T' AND (hostOrganization is populated OR hostMrpType='TIPQA')
     */
    private boolean isHostOrganizationPopulated(com.tiptech.tipqadatamodel.domain.GRouteCode routeCode) {
        // Must be Host Managed
        boolean isHostManaged = "T".equals(routeCode.getHostManaged());
        if (!isHostManaged) {
            return false;
        }
        // TIPQA mrpType does not require hostOrganization
        if ("TIPQA".equals(routeCode.getHostMrpType())) {
            return true;
        }
        String hostOrg = routeCode.getHostOrganization();
        return hostOrg != null && !hostOrg.trim().isEmpty();
    }

    /**
     * TFS-2093935-JMW-0007.13: Generate G_HOST_ROUTE_CODE outbound record
     * Checks for existing record to prevent duplicates when Apply is clicked multiple times
     */
    private void processOutboundRouteHeader(com.tiptech.tipqadatamodel.domain.GRouteCode routeCode) {
        // Check for existing outbound record
        com.tiptech.tipqadatamodel.domain.GHostRouteCode existing = gHostRouteCodeDAO.findExistingOutboundHeader(
            routeCode.getBusinessUnit(),
            routeCode.getRouteCode(),
            routeCode.getRoutingSequenceId(),
            routeCode.getRouteNumber(),
            routeCode.getRoutingRevision()
        );

        com.tiptech.tipqadatamodel.domain.GHostRouteCode outbound;
        boolean isUpdate = false;

        if (existing != null) {
            // Duplicate found - update existing record
            outbound = existing;
            isUpdate = true;
            java.util.logging.Logger.getLogger(getClass().getName()).info(
                "Found existing G_HOST_ROUTE_CODE (PK=" + existing.getGHostRouteCodePk() +
                "), updating with latest values including auditTrailRevision"
            );
        } else {
            // No duplicate - create new record
            outbound = new com.tiptech.tipqadatamodel.domain.GHostRouteCode();
            java.util.logging.Logger.getLogger(getClass().getName()).info(
                "No existing G_HOST_ROUTE_CODE found, inserting new record"
            );
        }

        // Copy fields from GRouteCode to GHostRouteCode (always update all fields)
        outbound.setRouteCode(routeCode.getRouteCode());
        outbound.setRouteDesc(routeCode.getRouteDesc());
        outbound.setAuditTrailRevision(routeCode.getAuditTrailRevision()); // Always update to latest
        outbound.setRStatus(routeCode.getRStatus());
        outbound.setWhoModified(routeCode.getWhoModified());
        outbound.setDateModified(routeCode.getDateModified());
        outbound.setBusinessUnit(routeCode.getBusinessUnit());
        outbound.setLineNumber(routeCode.getLineNumber());
        outbound.setOrigRouteCode(routeCode.getOrigRouteCode());
        outbound.setWorkOrder(routeCode.getWorkOrder());
        outbound.setRoutingRevision(routeCode.getRoutingRevision());
        outbound.setSupersedePrev(routeCode.getSupersedePrev());
        outbound.setHostMrpType(routeCode.getHostMrpType());
        outbound.setHostOrganization(routeCode.getHostOrganization());
        outbound.setHostLastImportDate(routeCode.getHostLastImportDate());
        outbound.setRouteType(routeCode.getRouteType());
        outbound.setRouteReleased(routeCode.getRouteReleased());
        outbound.setRouteNumber(routeCode.getRouteNumber());
        outbound.setRoutingSequenceId(routeCode.getRoutingSequenceId());
        outbound.setAlternate(routeCode.getAlternate());
        outbound.setObsolete(null); // Not in source
        outbound.setMoType(null); // Not in source
        outbound.setTranstat("A"); // Always 'A' for header on Apply
        outbound.setTransid(null); // Generated by system
        outbound.setPersonelId(userInfo.getLoginId());

        // Save to outbound table (insert if new, update if existing)
        gHostRouteCodeDAO.saveOrUpdate(outbound, !isUpdate);
    }

    /**
     * TFS-2093935-JMW-0007.13: Generate G_HOST_ROUTE_OPERATION_STEPS outbound records
     * Only processes steps where fromHost='T' AND transtat IN ('A','D','U')
     */
    private void processOutboundOperationSteps(java.util.List<com.tiptech.tipqadatamodel.domain.GRouteOperationSteps> opSteps,
                                               com.tiptech.tipqadatamodel.domain.GRouteCode routeCode) {
        for (com.tiptech.tipqadatamodel.domain.GRouteOperationSteps step : opSteps) {
            // TFS-2093935-JMW-0007.13: Only process fromHost='T' steps with transtat populated
            if (!"T".equals(step.getFromHost())) {
                continue; // Skip non-host steps
            }

            String transtat = step.getTranstat();
            if (transtat == null || (!transtat.equals("A") && !transtat.equals("D") && !transtat.equals("U"))) {
                continue; // Skip steps without valid transtat
            }

            // TFS-2093935-JMW-0007.15: Check for existing outbound record
            GHostRouteOperationSteps existing = gHostRouteOperationStepsDAO.findExistingOutboundRecord(
                step.getBusinessUnit(),
                step.getRouteCode(),
                step.getRoutingSequenceId(),
                step.getRouteNumber(),
                step.getRoutingRevision(),
                step.getStepOrder(),
                step.getStepOrderSub(),
                step.getOperationCode()
            );

            // TFS-2093935-JMW-0007.15: Determine if update or insert
            boolean isUpdate = false;
            String finalTranstat = transtat;
            GHostRouteOperationSteps outbound;

            if (existing != null) {
                // Duplicate found - check transtat logic
                String existingTranstat = existing.getTranstat();

                // JMW-0007.15: If existing='A' and new='U', update but keep transtat='A'
                if ("A".equals(existingTranstat) && "U".equals(transtat)) {
                    outbound = existing;  // Update existing record
                    finalTranstat = "A";   // Keep transtat='A'
                    isUpdate = true;
                    java.util.logging.Logger.getLogger(getClass().getName()).info(
                        "TFS-2093935-JMW-0007.15: Found existing transtat='A', updating with new values but keeping transtat='A'"
                    );
                } else if ("U".equals(existingTranstat) && "U".equals(transtat)) {
                    outbound = existing;  // Update existing record
                    finalTranstat = "U";   // Keep transtat='U'
                    isUpdate = true;
                    java.util.logging.Logger.getLogger(getClass().getName()).info(
                        "TFS-2093935-JMW-0007.16: Found existing transtat='U', updating with new values but keeping transtat='U'"
                    );
                } else if ("A".equals(existingTranstat) && "D".equals(transtat)) {
                    // JMW-0007.17: If existing='A' and new='D', DELETE the existing record
                    gHostRouteOperationStepsDAO.delete(existing);
                    java.util.logging.Logger.getLogger(getClass().getName()).info(
                        "TFS-2093935-JMW-0007.17: Found existing transtat='A' with new transtat='D', deleted existing outbound record"
                    );
                    continue;  // Skip to next step - do not insert/update
                } else if ("U".equals(existingTranstat) && "D".equals(transtat)) {
                    // JMW-0007.18: If existing='U' and new='D', update existing and set transtat='D'
                    outbound = existing;  // Update existing record
                    finalTranstat = "D";   // Change transtat to 'D'
                    isUpdate = true;
                    java.util.logging.Logger.getLogger(getClass().getName()).info(
                        "TFS-2093935-JMW-0007.18: Found existing transtat='U' with new transtat='D', updating existing record and setting transtat='D'"
                    );
                } else if ("E".equals(existingTranstat)) {
                    // TFS-2093935-JMW-0007.19: If existing='E' (Error), update and set transtat='U'
                    outbound = existing;  // Update existing record
                    finalTranstat = "U";   // Always set to 'U' regardless of incoming transtat
                    isUpdate = true;
                    java.util.logging.Logger.getLogger(getClass().getName()).info(
                        "TFS-2093935-JMW-0007.19: Found existing transtat='E' with new transtat='" + transtat +
                        "', updating existing record and setting transtat='U'"
                    );
                } else if ("C".equals(existingTranstat)) {
                    // TFS-2093935-JMW-0007.20: If existing='C' (Complete), ignore and insert new record
                    outbound = new GHostRouteOperationSteps();
                    java.util.logging.Logger.getLogger(getClass().getName()).info(
                        "TFS-2093935-JMW-0007.20: Found existing transtat='C' (completed), ignoring and inserting new record with transtat='" + transtat + "'"
                    );
                } else {
                    // For other combinations, insert new record
                    outbound = new GHostRouteOperationSteps();
                    java.util.logging.Logger.getLogger(getClass().getName()).info(
                        "TFS-2093935-JMW-0007.15/16: Found existing transtat='" + existingTranstat +
                        "', inserting new record with transtat='" + transtat + "'"
                    );
                }
            } else {
                // No duplicate - insert new record
                outbound = new GHostRouteOperationSteps();
            }

            // Copy fields from GRouteOperationSteps to GHostRouteOperationSteps
            outbound.setRouteCode(step.getRouteCode());
            outbound.setOperationCode(step.getOperationCode());
            outbound.setStepOrder(step.getStepOrder());
            outbound.setAuditTrailRevision(step.getAuditTrailRevision());
            outbound.setOperationHours(step.getOperationHours());
            outbound.setBusinessUnit(step.getBusinessUnit());
            outbound.setWorkCenter(step.getWorkCenter());
            outbound.setDeptCode(step.getDeptCode());
            outbound.setReworkType(step.getReworkType());
            outbound.setPriorityOverrideType(step.getPriorityOverrideType());
            outbound.setStepOrderDesc(step.getStepOrderDesc());
            outbound.setHostItemid(step.getHostItemid());
            outbound.setHostMrpType(step.getHostMrpType());
            outbound.setHostOrganization(step.getHostOrganization());
            outbound.setRouteNumber(step.getRouteNumber());
            outbound.setStepOrderSub(step.getStepOrderSub());
            outbound.setReworkStep(step.getReworkStep());
            outbound.setRoutingSequenceId(step.getRoutingSequenceId());
            outbound.setRoutingRevision(step.getRoutingRevision());
            // TFS-2093935-JMW-0013.11: Copy date effectiveness fields
            outbound.setStartDate(step.getStartDate());
            outbound.setEndDate(step.getEndDate());

            // Set fields not in source to null
            outbound.setStepType(null);
            outbound.setOperationType(null);
            outbound.setLaborSubcontract(null);
            outbound.setOperationReleaseStatus(null);
            outbound.setProcessType(null);
            outbound.setRunType(null);
            outbound.setSetupHours(null);
            outbound.setMoveHours(null);
            outbound.setQueueHours(null);
            outbound.setOverlapHours(null);
            outbound.setRateSource(null);
            outbound.setKeyResource(null);
            outbound.setOrganization(null);
            outbound.setOrgAbbrev(null);

            // TFS-2093935-JMW-0007.15: Set audit fields and transtat
            if (isUpdate) {
                // Update existing record - preserve ENTRY_USER and ENTRY_DATE
                outbound.setChangeUser(userInfo.getLoginId());
                outbound.setChangeDate(dateUtils.getCurrentUTCDate());
            } else {
                // New record - set all audit fields
                outbound.setEntryUser(userInfo.getLoginId());
                outbound.setEntryDate(dateUtils.getCurrentUTCDate());
                outbound.setChangeUser(userInfo.getLoginId());
                outbound.setChangeDate(dateUtils.getCurrentUTCDate());
            }
            outbound.setTranstat(finalTranstat);  // Use computed transtat

            // Save to outbound table
            gHostRouteOperationStepsDAO.saveOrUpdate(outbound, !isUpdate);
        }
    }

}
