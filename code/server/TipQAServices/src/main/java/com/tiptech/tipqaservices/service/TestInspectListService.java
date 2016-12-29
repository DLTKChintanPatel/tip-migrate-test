//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.TestInspectListDAO;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GOperationToSkill;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.dto.TestInspectDTO;
import com.tiptech.tipqadatamodel.enums.ItemMasterHoldCheck;
import com.tiptech.tipqaservices.dto.ItemMasterHoldRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectListRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectListResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class TestInspectListService {

    @Autowired
    private TestInspectListDAO testInspectListDAO;

    @Autowired
    private ItemDAO itemDAO;
    
    @Autowired
    private ItemMasterHoldService itemMasterHoldService;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private ValidationService validationService;
    
    final static Logger logger = LogManager.getLogger(TestInspectListService.class);
    
    public TestInspectListResponseDTO getTestInspectListRecords(TestInspectListRequestDTO req) throws Exception{
        GItemMaster gItemMaster = itemDAO.getItemMasterWithMatchingWorkOrder(req.getWorkOrder(), req.getBusinessUnit(), req.getMasterBusinessUnit());
        if(isNull(gItemMaster)){
            throw new IllegalArgumentException(DebugUtility.objToString(gItemMaster,GItemMaster.class));            
        }
       
        String partNumber = gItemMaster.getPartNumber();
        String partDesc = gItemMaster.getPartDesc();
        if (!isNull(gItemMaster.getPartDesc2())){
            partDesc+=gItemMaster.getPartDesc2();
        }
        
        ItemMasterHoldRequestDTO itemMasterHoldRequestDTO = createItemMasterHoldRequest(partNumber, ItemMasterHoldCheck.GIVEWARNING, req.getBusinessUnit(), req.getMasterBusinessUnit());

        Boolean partIsOnHold = itemMasterHoldService.getItemMasterOnHold(itemMasterHoldRequestDTO).isIsOnHold();
        Boolean userHasSkillLevel = doesUserHaveSkillLevel(req);

        List<TestInspectDTO> testInspectList = testInspectListDAO.getTestInspectList(req.getWorkOrder(), req.getOperationCode(), req.getStepOrder(), req.getStepOrderSub(), req.getBusinessUnit(), req.getMasterBusinessUnit(), req.getSerials());
        
        TestInspectListResponseDTO response = new TestInspectListResponseDTO(partIsOnHold, userHasSkillLevel, partNumber, partDesc, testInspectList);
        return response;
    }
        
    private Boolean doesUserHaveSkillLevel(TestInspectListRequestDTO req){
        List<GOperationToSkill> gOperationToSkillList = testInspectListDAO.getGOperationToSkillList(req.getOperationCode(), req.getBusinessUnit(), req.getMasterBusinessUnit());
        if (gOperationToSkillList.isEmpty()){
            return true;
        } else {
            List<GSkillsToEmp> gSkillsToEmpList = userService.getGSkillsToEmpList(req.getLoginid(), req.getBusinessUnit());
            for (GOperationToSkill operation : gOperationToSkillList){
                String match = validationService.validateSkillLevel(gSkillsToEmpList, operation.getSkillLevel());
                if (match.compareTo("") == 0){
                    return true;
                }
            }
        }
        return false;
    }

    public ItemMasterHoldRequestDTO createItemMasterHoldRequest(String partNumber, ItemMasterHoldCheck itemMasterHoldCheck, String businessUnit, String masterBusinessUnit) {
        ItemMasterHoldRequestDTO dto = new ItemMasterHoldRequestDTO();
        dto.setPartNumber(partNumber);
        dto.setHoldCheck(itemMasterHoldCheck);
        dto.setBusinessUnit(businessUnit);
        dto.setMasterBusinessUnit(masterBusinessUnit);
        return dto;
    }
}
