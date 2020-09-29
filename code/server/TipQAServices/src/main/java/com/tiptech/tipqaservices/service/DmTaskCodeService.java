// LINT_TAG 7334664E778D819BB064B78B32F7551C063211B1371EAED315E614C8ABD946AB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

//import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
//import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DmTaskCodeDAO;
//import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
//import com.tiptech.tipqadatamodel.dao.GSetupDAO;
//import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
//import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.DmTaskCodeRequestDTO;
import com.tiptech.tipqaservices.dto.DmTaskCodeResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateDmTaskCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateDmTaskCodeResponseDTO;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author Ryali
 */
@Service(value = "DmTaskCodeService")
@Scope("singleton")
public class DmTaskCodeService {

    final static Logger logger = LogManager.getLogger(DmTaskCodeService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DmTaskCodeDAO dmTaskCodeDAO;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;

    public SaveOrUpdateDmTaskCodeResponseDTO updateDmTaskCode(SaveOrUpdateDmTaskCodeRequestDTO request) throws Exception {
        SaveOrUpdateDmTaskCodeResponseDTO response = new SaveOrUpdateDmTaskCodeResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        //List<String> businessUnitList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GTaskCode gTaskCode = dmTaskCodeDAO.getDMTaskCode(businessUnitList, request.getGTaskCode().getTaskCode(), request.getGTaskCode().getRStatus());
        
        if(gTaskCode != null && request.isIsNew()) {
           response.setMessage("DUPLICATE_TASK_CODE");
        } else if(gTaskCode == null && !request.isIsNew()) {
            response.setMessage("RECORD_NOT_FOUND");
        } else {
            gTaskCode = request.getGTaskCode();
            
            if(request.isTaskPlanUpdated()){
                gTaskCode.setTaskPlanMtsn(memoService.saveMemo("G", request.getBusinessUnit(), request.getTaskPlanText(), request.getGTaskCode().getTaskPlanMtsn()));
            }
            
            gTaskCode.setDateModified(dateUtils.getCurrentDBDate());
            gTaskCode.setWhoModified(userInfo.getLoginId());
            dmTaskCodeDAO.saveOrUpdate(gTaskCode);
            response.setGTaskCode(dmTaskCodeDAO.getDMTaskCode(businessUnitList, gTaskCode.getTaskCode(), gTaskCode.getRStatus()));
        }
        
        return response;

    }

    public DmTaskCodeResponseDTO getDmTaskCode(DmTaskCodeRequestDTO req) {
        DmTaskCodeResponseDTO response = new DmTaskCodeResponseDTO();
        List<GTaskCode> finalTaskCodeList = new ArrayList<GTaskCode>();
        
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        String rstat = req.getRStatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        List<GTaskCode> result = dmTaskCodeDAO.getDMTaskCode(buList, req.getTaskCode(), req.getTaskDesc(), req.getTaskPlanCompletion(), req.getAppliesToDM(), rstat, req.getAppliesToAPQ(), req.getHeader(), req.getRiskAssesmentRequired());
        if(result.size()>0){
            for(GTaskCode gTaskCodeObj:result){
                gTaskCodeObj.setStringTaskPlanMtsn(getConvertedTextOfMemo("G", gTaskCodeObj.getBusinessUnit(), gTaskCodeObj.getTaskPlanMtsn(), gTaskCodeObj.getRStatus()));
                finalTaskCodeList.add(gTaskCodeObj);
            }
        }
        
        
        response.setDmTaskCodeList(finalTaskCodeList);
        
        return response;
    }

    public DmTaskCodeResponseDTO deleteDMTaskCodeRecord(DmTaskCodeRequestDTO request) throws Exception {
        DmTaskCodeResponseDTO response = new DmTaskCodeResponseDTO();

        List<GTaskCode> dmTaskCodeList = dmTaskCodeDAO.deleteDmTaskCode(request.getDmTaskCodePk());
        if (!isNull(dmTaskCodeList) && !dmTaskCodeList.isEmpty()) {

            response.setDmTaskCodeList(dmTaskCodeList);

        }

        return response;
    }

    public DmTaskCodeResponseDTO getDmTaskCodeList(BaseRequestDTO req) {
        DmTaskCodeResponseDTO response = new DmTaskCodeResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GTaskCode> dmTaskCodeList = dmTaskCodeDAO.getDMTaskCode(buList, null, null, null, "T", "A", null, null, null);
        response.setDmTaskCodeList(dmTaskCodeList);
        return response;
    }
    
    public String getConvertedTextOfMemo(String moduleType, String businessUnit, Long taskPlanMtsn, String RStatus) {
        String memoText = "";
        MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
        MemoResponseDTO memoResponseDTO = new MemoResponseDTO();
        
        memoRequestDTO.setModuleType(moduleType);
        memoRequestDTO.setBusinessUnit(businessUnit);
        memoRequestDTO.setMtsn(taskPlanMtsn);
        memoRequestDTO.setrStatus(RStatus);
        memoResponseDTO = memoService.getMemoText(memoRequestDTO, businessUnit, false);
        memoText = memoResponseDTO.getText();
        
        return memoText;
    }

}
