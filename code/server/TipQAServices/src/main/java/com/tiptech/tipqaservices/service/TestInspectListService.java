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
import java.util.List;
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
        String partNumber = gItemMaster.getPartNumber();
        String partDesc = gItemMaster.getPartDesc() + gItemMaster.getPartDesc2();
        
        ItemMasterHoldRequestDTO itemMasterHoldRequestDTO = new ItemMasterHoldRequestDTO();
        itemMasterHoldRequestDTO.setPartNumber(partNumber);
        itemMasterHoldRequestDTO.setHoldCheck(ItemMasterHoldCheck.GIVEWARNING);
        itemMasterHoldRequestDTO.setBusinessUnit(req.getBusinessUnit());
        itemMasterHoldRequestDTO.setMasterBusinessUnit(req.getMasterBusinessUnit());
        Boolean partIsOnHold = itemMasterHoldService.getItemMasterOnHold(itemMasterHoldRequestDTO).isIsOnHold();
        
        Boolean userHasSkillLevel = false;
        List<GOperationToSkill> gOperationToSkillList = testInspectListDAO.getGOperationToSkillList(req.getOperationCode(), req.getBusinessUnit(), req.getMasterBusinessUnit());
        if (gOperationToSkillList.isEmpty()){
            userHasSkillLevel = true;
        } else {
            for (GOperationToSkill operation : gOperationToSkillList){
                List<GSkillsToEmp> gSkillsToEmpList = userService.getGSkillsToEmpList(partDesc, partDesc);
                String match = validationService.validateSkillLevel(gSkillsToEmpList, partDesc);
                if (match.compareTo("") != 0){
                    userHasSkillLevel = true;
                }
            }
        }
        
        List<TestInspectDTO> testInspectList = testInspectListDAO.getTestInspectList(req.getWorkOrder(), req.getOperationCode(), req.getStepOrder(), req.getStepOrderSub(), req.getBusinessUnit(), req.getMasterBusinessUnit(), req.getSerials());
        
        TestInspectListResponseDTO response = new TestInspectListResponseDTO(partIsOnHold, userHasSkillLevel, partNumber, partDesc, testInspectList);
        return response;
    }
    
}
