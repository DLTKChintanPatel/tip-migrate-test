package com.tiptech.tipqaservices.service;
import com.tiptech.tipqaservices.dto.InfoDrilldownRequestDTO;
import com.tiptech.tipqaservices.dto.InforDrilldownResponseDTO;
import com.tiptech.tipqadatamodel.dao.FindPersonOrApprGrpDAO;
import com.tiptech.tipqadatamodel.dao.GApprovalGroupsDAO;
import com.tiptech.tipqadatamodel.domain.GApprGroups;
import com.tiptech.tipqadatamodel.dto.ApprovalGroupToLoginDTO;
import com.tiptech.tipqadatamodel.dto.FindAssigneeRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.INFO_DRILLDOWN_TYPE;
import com.tiptech.tipqadatamodel.util.EnumTypes.APPROVAL_GROUP_LOGIN_REL;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Objects;
import java.util.Set;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author rjw
 */
@Service(value = "InfoDrilldownService")
@Scope("singleton")
public class InfoDrilldownService {
 
    @Autowired
    private FindPersonOrApprGrpDAO findpersonOrApprGrpDAO;

    @Autowired
    private GApprovalGroupsDAO gApprovalGroupsDAO;
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    final static Logger logger = LogManager.getLogger(InfoDrilldownService.class);
 
    public InforDrilldownResponseDTO getInfoDrilldown(InfoDrilldownRequestDTO request) throws Exception {
        List<String> buList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        
        InforDrilldownResponseDTO response = new InforDrilldownResponseDTO();
        switch(request.getDrilldownType()) {
            case ASSIGNTO:
                response.setItems(getAssignToInfo(request, buList));
                break;
            case BUYER:
                response.setItems(getBuyerInfo(request, buList));
                break;
            case PLANNER:
                response.setItems(getPlannerInfo(request, buList));
                break;
            case SUPERVISOR:
                response.setItems(getSupervisorInfo(request, buList));
                break;
//            case ITEMMASTER:
//                break;               
            default:  
                String err = "Unsupported Drilldown Type was passed into getInfoDrilldown() : Type = " + request.getDrilldownType().toString();
                logger.error(err);
                throw new Exception(err);
        }

        return response;            
    }
    
    private LinkedHashMap<String, String> getAssignToInfo(InfoDrilldownRequestDTO request, List<String> businessUnitList) {
        LinkedHashMap<String,String> response = new LinkedHashMap();
        FindAssigneeRequestDTO req =  new FindAssigneeRequestDTO();
        req.setBusinessUnit(request.getBusinessUnit());
        
        if (request.getDrilldownValue().equals(request.getDrilldownValue().toLowerCase())) {
            req.setLoginId(request.getDrilldownValue());

            LinkedHashMap<String, String> info = getLoginAndResponse(req, businessUnitList);
            Set<String> keys = info.keySet();
            keys.forEach((k) -> {
                response.put(k, info.get(k));
            });        
            
//            Object[] temp = findpersonOrApprGrpDAO.getDrilldownForLogin(req);            
//            if (temp == null) {
//                response.put("RECORD_NOT_FOUND", "");
//            } else {
//                response.put("LOGIN_ID", (String) temp[0]);
//                response.put("LOGIN_NAME", (String) temp[1] + " " + (String) temp[2]);
//                response.put("EMAIL", (String) temp[3]);
//                response.put("INSPECTION_STAMP", (String) temp[4]);
//                response.put("BUYER", (String) temp[5]);
//                response.put("PLANNER", (String) temp[6]);
//                response.put("PHONE_NUMBER", (String) temp[7]);
//                response.put("PHONE_EXTENSION", (String) temp[8]);
//                response.put("WORK_SHIFT", (String) temp[9]);
//                response.put("SUPERVISOR", (String) temp[10]);
//                response.put("DEPARTMENT", (String) temp[11]);
//            }
        } else {
            req.setApprGrp(request.getDrilldownValue());
            GApprGroups gApprGroups = gApprovalGroupsDAO.getGApprovalGroups(businessUnitList, req.getApprGrp());
            
            if ( gApprGroups == null ) {
                response.put("RECORD_NOT_FOUND", "");
            } else {
                response.put("APPROVAL_GROUP", gApprGroups.getApprovalGroup());
                response.put("DESCRIPTION", gApprGroups.getGroupName());
                response.put(String.valueOf(response.size()), ""); // key needs to be unique, will not be translated on client side so shows up as blank
                List<ApprovalGroupToLoginDTO> approvalGroupToLogins;
                
                for (APPROVAL_GROUP_LOGIN_REL module : APPROVAL_GROUP_LOGIN_REL.values()) {
                    response.put(module.getValue() + "_EMAIL", "");
                    approvalGroupToLogins = findpersonOrApprGrpDAO.getApprovalGroupToLogins(gApprGroups.getApprovalGroup(), module.getValue(), req.getBusinessUnit(), false, true);
                    if (Objects.nonNull(approvalGroupToLogins)) {
                        for (ApprovalGroupToLoginDTO dto : approvalGroupToLogins) {
                            response.put(String.valueOf(response.size()), dto.getLoginId().concat(" - ").concat(dto.getFirstName().concat(" ").concat(dto.getLastName())));
                        }   
                    }   
                    
                }                
            }
        }
        
        return response;
    }
    
    private LinkedHashMap<String, String> getBuyerInfo(InfoDrilldownRequestDTO request, List<String> businessUnitList) {
        LinkedHashMap<String,String> response = new LinkedHashMap();
        FindAssigneeRequestDTO req =  new FindAssigneeRequestDTO();

        req.setBusinessUnit(request.getBusinessUnit());
        req.setBuyer(request.getDrilldownValue());
        response.put("PART_BUYER", request.getDrilldownValue());
        
        LinkedHashMap<String, String> info = getLoginAndResponse(req, businessUnitList);
        Set<String> keys = info.keySet();
        keys.forEach((k) -> {
            response.put(k, info.get(k));
        });        
                
        return response;
    }

    private LinkedHashMap<String, String> getPlannerInfo(InfoDrilldownRequestDTO request, List<String> businessUnitList) {
        LinkedHashMap<String,String> response = new LinkedHashMap();
        FindAssigneeRequestDTO req =  new FindAssigneeRequestDTO();

        req.setBusinessUnit(request.getBusinessUnit());
        req.setPlanner(request.getDrilldownValue());
        response.put("PART_PLANNER", request.getDrilldownValue());

        LinkedHashMap<String, String> info = getLoginAndResponse(req, businessUnitList);
        Set<String> keys = info.keySet();
        keys.forEach((k) -> {
            response.put(k, info.get(k));
        });        
                
        return response;
    }
    
    private LinkedHashMap<String, String> getSupervisorInfo(InfoDrilldownRequestDTO request, List<String> businessUnitList) {
        LinkedHashMap<String,String> response = new LinkedHashMap();
        FindAssigneeRequestDTO req =  new FindAssigneeRequestDTO();

        req.setBusinessUnit(request.getBusinessUnit());
        req.setBuyer(request.getDrilldownValue());
        response.put("WORK_SUPERVISOR", request.getDrilldownValue());
        
        LinkedHashMap<String, String> info = getLoginAndResponse(req, businessUnitList);
        Set<String> keys = info.keySet();
        keys.forEach((k) -> {
            response.put(k, info.get(k));
        });        
                
        return response;
    }
    
    private LinkedHashMap<String, String> getLoginAndResponse(FindAssigneeRequestDTO request, List<String> businessUnitList) {
        LinkedHashMap<String,String> response = new LinkedHashMap();
        Object[] temp = findpersonOrApprGrpDAO.getDrilldownForLogin(request);
            
        if (temp == null) {
            response.put("RECORD_NOT_FOUND", "");
        } else {
            response.put("LOGIN_ID", (String) temp[0]);
            response.put("LOGIN_NAME", (String) temp[1] + " " + (String) temp[2]);
            response.put("EMAIL", (String) temp[3]);
            response.put("INSPECTION_STAMP", (String) temp[4]);
            response.put("BUYER", (String) temp[5]);
            response.put("PLANNER", (String) temp[6]);
            response.put("PHONE_NUMBER", (String) temp[7]);
            response.put("PHONE_EXTENSION", (String) temp[8]);
            response.put("WORK_SHIFT", (String) temp[9]);
            response.put("SUPERVISOR", (String) temp[10]);
            response.put("DEPARTMENT", (String) temp[11]);
        }
        return response;
    }            
}
