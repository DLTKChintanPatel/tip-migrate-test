// LINT_TAG CBAB3D38D63423677815EAA57C65F223034FBE02B8BF55F621AB0C74245C573F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

//import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
//import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DmTaskCodeDAO;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.util.CodeMaintenanceUtilDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DmTaskCodeResponseDTO;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.GTaskCodeRequestDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateDmTaskCodeRequestDTO;
import com.tiptech.tipqaservices.dto.SaveOrUpdateDmTaskCodeResponseDTO;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

//import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
//import com.tiptech.tipqadatamodel.dao.GSetupDAO;
//import com.tiptech.tipqadatamodel.dao.UserDAO;
//import com.tiptech.tipqadatamodel.util.DateUtils;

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

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private CodeMaintenanceUtilDAO codeMaintenanceUtilDAO;

    @Autowired
    private DMDocumentService dmDocumentService;

    public SaveOrUpdateDmTaskCodeResponseDTO updateDmTaskCode(SaveOrUpdateDmTaskCodeRequestDTO request) throws Exception {
        SaveOrUpdateDmTaskCodeResponseDTO response = new SaveOrUpdateDmTaskCodeResponseDTO();
        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        List<GTaskCode> dmTaskCodeList = dmTaskCodeDAO.getDMTaskCode(businessUnitList, request.getGTaskCode().getTaskCode(), null, null, null, null,null, null, null, null, null, null);
        if(request.isIsReactivating()  || request.isIsNew() ) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFoundWithCompositeKeyField(
                    GTaskCode.class,
                    "taskCode",
                    request.getGTaskCode().getTaskCode(),
                    request.getBusinessUnit(),
                    request.isIsNew(),
                    request.isIsReactivating(),
                    "gTaskCodeId", true);
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }

        }
        if(dmTaskCodeList.isEmpty() && !request.isIsNew()) {
            response.setMessage("RECORD_NOT_FOUND");
        } else {
            GTaskCode gTaskCode = request.getGTaskCode();
            
            if(request.isTaskPlanUpdated()){
                gTaskCode.setTaskPlanMtsn(memoService.saveMemo("G", request.getBusinessUnit(), request.getTaskPlanText(), request.getGTaskCode().getTaskPlanMtsn()));
            }
            
            gTaskCode.setDateModified(dateUtils.getCurrentUTCDate());
            gTaskCode.setWhoModified(userInfo.getLoginId());
            dmTaskCodeDAO.saveOrUpdate(gTaskCode);
            if (request.isIsReactivating() || "I".equals(gTaskCode.getRStatus())) {
                DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(gTaskCode.getAttachGrpTaskPlan(), "G",
                        gTaskCode.getBusinessUnit(), gTaskCode.getRStatus(), false);
                dmDocumentService.deleteOrReactivateDmWhereUsedList(List.of(dmWhereUsedDTO));
            }
            GTaskCode dmTaskCode = codeMaintenanceUtilDAO.querySingleWithCompositeKeyField(GTaskCode.class,"taskCode", request.getGTaskCode().getTaskCode(), request.getBusinessUnit(), "gTaskCodeId");
            response.setGTaskCode(dmTaskCode);
        }
        
        return response;

    }

    public DmTaskCodeResponseDTO getDmTaskCode(GTaskCodeRequestDTO req) {
        DmTaskCodeResponseDTO response = new DmTaskCodeResponseDTO();
        List<GTaskCode> finalTaskCodeList = new ArrayList<GTaskCode>();
        List<String> buList;
        if(req.getQueryLbu()) {
            buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        String rstat = req.getRStatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        List<GTaskCode> result = dmTaskCodeDAO.getDMTaskCode(buList, req.getTaskCode(), req.getTaskDesc(),
                req.getTaskPlanCompletion(), req.getAppliesToDM(), rstat, req.getAppliesToAPQ(), req.getHeader(),
                req.getRiskAssesmentRequired(), req.getAlwScheduleStatImpactApq(), req.getAppliesToCM(), req.getTaskApprovalRequired());
        if(result.size()>0){
            for(GTaskCode gTaskCodeObj:result){
                gTaskCodeObj.setStringTaskPlanMtsn(getConvertedTextOfMemo("G", gTaskCodeObj.getBusinessUnit(), gTaskCodeObj.getTaskPlanMtsn(), gTaskCodeObj.getRStatus()));
                finalTaskCodeList.add(gTaskCodeObj);
            }
        }
        
        
        response.setDmTaskCodeList(finalTaskCodeList);
        
        return response;
    }

    public DmTaskCodeResponseDTO getDmTaskCodeList(GTaskCodeRequestDTO req) {
        DmTaskCodeResponseDTO response = new DmTaskCodeResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GTaskCode> dmTaskCodeList = dmTaskCodeDAO.getDMTaskCode(buList, null, null, null, req.getAppliesToDM(), "A", req.getAppliesToAPQ(), null, null, null, req.getAppliesToCM(), req.getTaskApprovalRequired());
        response.setDmTaskCodeList(dmTaskCodeList);
        return response;
    }
    
    public String getConvertedTextOfMemo(String moduleType, String businessUnit, Long taskPlanMtsn, String RStatus) {
        String memoText = "";
        MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
        MemoResponseDTO memoResponseDTO = new MemoResponseDTO();
        
        memoRequestDTO.setModuleType(moduleType);
        memoRequestDTO.setBusinessUnit(businessUnit);
        memoRequestDTO.setMtsn(isNull(taskPlanMtsn) ? 0L : taskPlanMtsn);
        memoRequestDTO.setrStatus(RStatus);
        memoResponseDTO = memoService.getMemoText(memoRequestDTO, businessUnit, false);
        memoText = memoResponseDTO.getText();
        
        return memoText;
    }

}
