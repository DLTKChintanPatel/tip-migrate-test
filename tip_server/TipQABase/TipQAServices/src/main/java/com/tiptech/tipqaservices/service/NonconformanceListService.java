//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.NonconformanceListDAO;
import com.tiptech.tipqadatamodel.dao.TestInspectListDAO;
import com.tiptech.tipqadatamodel.domain.GOperationToSkill;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.dto.NonconformanceListDTO;
import com.tiptech.tipqaservices.dto.NonconformanceListRequestDTO;
import com.tiptech.tipqaservices.dto.NonconformanceListResponseDTO;
import java.util.ArrayList;
import static com.tiptech.tipqaservices.util.DebugUtility.objToString;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "NonconformanceListService")
@Scope("singleton")
public class NonconformanceListService {
    
    @Autowired
    private IPInspectionListingService ipInspectionListingService;
    
    @Autowired
    private NonconformanceListDAO nonconformanceListDAO;
    
    @Autowired
    private ExportLicenseService exportLicenseSvc;
    
    @Autowired
    private TestInspectListDAO testInspectListDAO;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private UserService userService;
    
    public NonconformanceListResponseDTO getNonconformanceList(NonconformanceListRequestDTO request) throws Exception{      
        if(isNull(request)){
            throw new IllegalArgumentException(objToString(request, NonconformanceListRequestDTO.class));
        }
        String atRework = request.getAtRework();
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String orderNum = request.getOrderNum();
        String operation = request.getOperation();
        String stepOrder = request.getStepOrder();
        String subStepOrder = request.getSubStepOrder();
        String partNum = request.getPartNum();
        List<String> serialsList = request.getSerialsList();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        if ("".equals(masterBusinessUnit)) masterBusinessUnit = null;
        if ("".equals(orderNum)) orderNum = null;
        if ("".equals(operation)) operation = null;
        if ("".equals(stepOrder)) stepOrder = null;
        if ("".equals(subStepOrder)) subStepOrder = null;
        if ("".equals(partNum)) partNum = null;
        if (serialsList != null){
            if (serialsList.isEmpty()) serialsList = null;
        }        
        //Convert serialsList to string format expected by DAO:
        String serials = "";
        if (serialsList != null){    
            for (int i=0; i<serialsList.size(); i++){
                if (i<serialsList.size()-1){
                    serials = serials+"'"+serialsList.get(i)+"', ";
                } else {
                    serials = serials.concat("'"+serialsList.get(i)+"'");
                }
            }
        } else {
            serials = null;
        }
        NonconformanceListResponseDTO response = new NonconformanceListResponseDTO();
//        response.setNonconformanceList(nonconformanceListDAO.getNonconformanceList(atRework, businessUnit, masterBusinessUnit, serials, orderNum, operation, stepOrder, subStepOrder, partNum));
        
        if (StringUtils.isNotEmpty(operation)) {
            List<GSkillsToEmp> gSkillsToEmpList = userService.getGSkillsToEmpList(userInfo.getLoginId(), businessUnit);
            List<GOperationToSkill> gOperationToSkillList = testInspectListDAO.getGOperationToSkillList(operation, businessUnit, masterBusinessUnit);
            response.setUserHasSkill(ipInspectionListingService.doesUserHaveSkillLevel(gOperationToSkillList, gSkillsToEmpList));
        } else {
            response.setUserHasSkill(true);
        }
        List<NonconformanceListDTO> nonconformanceTempList = nonconformanceListDAO.getNonconformanceList(atRework, businessUnit, masterBusinessUnit, serials, orderNum, operation, stepOrder, subStepOrder, partNum);
        List<NonconformanceListDTO> nonconformanceList = new ArrayList();
        for(NonconformanceListDTO nonconformanceItem: nonconformanceTempList){
            if (!exportLicenseSvc.exportRestricted(nonconformanceItem.getNcPn(), "", false)) {
                nonconformanceList.add(nonconformanceItem);
            }
        }
        response.setNonconformanceList(nonconformanceList); 
        return response;
    }
    //mwi 6/6/2016 #31965 - returns a list of open (have not been closed or voided) nonconformances
    public NonconformanceListResponseDTO getOpenNcData(NonconformanceListRequestDTO request) throws Exception{   
        if(isNull(request)){
            throw new IllegalArgumentException(objToString(request, NonconformanceListRequestDTO.class));
        }
        Long ipsn = request.getIpsn();
        String businessUnit = request.getBusinessUnit();
        String masterBusinessUnit = request.getMasterBusinessUnit();
        String orderNum = request.getOrderNum();
        String serialNumber = request.getSerialNumber();
        //DAO expects null, not empty strings.
        if ("".equals(businessUnit)) businessUnit = null;
        NonconformanceListResponseDTO response = new NonconformanceListResponseDTO();
        response.setNonconformanceList(nonconformanceListDAO.getOpenNcData(businessUnit, masterBusinessUnit, orderNum, serialNumber));
        return response;
    }
}
