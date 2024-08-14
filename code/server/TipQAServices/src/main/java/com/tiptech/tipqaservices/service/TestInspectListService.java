// LINT_TAG 5F03C1EAB73F59F73C223E1F02A045AF76D6E98BB54E4E55DE0C32253AB7D3DC
//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.dao.OperationDAO;
import com.tiptech.tipqadatamodel.dao.TestInspectListDAO;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationToSkill;
import com.tiptech.tipqadatamodel.domain.GSkillsToEmp;
import com.tiptech.tipqadatamodel.dto.TestInspectDTO;
import com.tiptech.tipqadatamodel.enums.ItemMasterHoldCheck;
import com.tiptech.tipqaservices.dto.ItemMasterHoldRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectListRequestDTO;
import com.tiptech.tipqaservices.dto.TestInspectListResponseDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "TestInspectListService")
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

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private OperationDAO operationDAO;

    final static Logger logger = LogManager.getLogger(TestInspectListService.class);
    
    public TestInspectListResponseDTO getTestInspectListRecords(TestInspectListRequestDTO req) throws Exception{
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GItemMaster gItemMaster = itemDAO.getItemMasterWithMatchingWorkOrder(req.getWorkOrder(), businessUnits);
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
        boolean userHasSkillLevel = doesUserHaveSkillLevel(req);

        List<TestInspectDTO> testInspectList = testInspectListDAO.getTestInspectList(req.getWorkOrder(), req.getOperationCode(), req.getStepOrder(), req.getStepOrderSub(), req.getBusinessUnit(), req.getMasterBusinessUnit(), req.getSerials());

        if(testInspectList != null && testInspectList.size() > 0) {
            testInspectList = testInspectList.stream().filter(rec ->
                    rec.getDateCodeQuantity() != null && !rec.getDateCodeQuantity().equals(0L)).collect(Collectors.toList());
        }

        TestInspectListResponseDTO response = new TestInspectListResponseDTO(partIsOnHold, userHasSkillLevel, partNumber, partDesc, testInspectList);
        return response;
    }
        
    public boolean doesUserHaveSkillLevel(TestInspectListRequestDTO req) {
        boolean userHasSkills = true;
        Long planNumber = req.getPlanNumber();
        Long planRevision = req.getPlanRevision();
        if(!isNull(req.getGOperationHistPk()) && req.getGOperationHistPk() > 0L) {
            GOperation op = operationDAO.getOperationByHist(req.getGOperationHistPk());
            if (op != null) {
                planNumber = op.getPlanNumber();
                planRevision = op.getPlanRevision();
            }
        }
        List<GOperationToSkill> gOperationToSkillList = testInspectListDAO.getGOperationToSkillList(req.getOperationCode(), planNumber, planRevision, req.getBusinessUnit(), req.getMasterBusinessUnit());
        if (gOperationToSkillList != null && !gOperationToSkillList.isEmpty()) {
            List<GSkillsToEmp> gSkillsToEmpList = userService.getGSkillsToEmpList(req.getLoginid(), req.getBusinessUnit());
            int numberOfOperationToSkillRecords = gOperationToSkillList.size();
            for (int i = 0; i < numberOfOperationToSkillRecords && userHasSkills; i++) {
                String match = validationService.validateSkillLevel(gSkillsToEmpList, gOperationToSkillList.get(i).getSkillLevel());
                userHasSkills = ((match.compareTo("")) == 0);
            }
        }
        return userHasSkills;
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
