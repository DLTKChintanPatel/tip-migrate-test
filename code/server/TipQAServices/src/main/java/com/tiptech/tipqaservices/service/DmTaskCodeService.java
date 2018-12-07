// LINT_TAG 930210DB166ABB410F6078447927A4B96D34F6C9DE614B23B3F63EA5FBAFDAD0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

//import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
//import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DmTaskCodeDAO;
import com.tiptech.tipqadatamodel.domain.DmCategory;
//import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
//import com.tiptech.tipqadatamodel.dao.GSetupDAO;
//import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.util.EnumTypes;
//import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.DmTaskCodeRequestDTO;
import com.tiptech.tipqaservices.dto.DmTaskCodeResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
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

    public ResultDTO updateDmTaskCode(DmTaskCodeRequestDTO req) throws Throwable {
        ResultDTO response = new ResultDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GTaskCode gTaskCode = null;
        boolean isNew = false;
        boolean updateInd = false;
        
        gTaskCode = dmTaskCodeDAO.getDMTaskCode(buList, req.getTaskCode(), req.getRStatus());
       
        if (gTaskCode == null) {
            gTaskCode = new GTaskCode();
            gTaskCode.setTaskPlanMtsn(memoService.saveMemo("G", req.getBusinessUnit(), req.getTaskPlanMtsn(), new Long(0)));
            PropertyHelper.copyProperties(req, gTaskCode);
            isNew = true;
        } else {
                gTaskCode.setTaskDesc(req.getTaskDesc());
                gTaskCode.setTaskPlanCompletion(req.getTaskPlanCompletion());
                gTaskCode.setTaskPlanMtsn(memoService.saveMemo("G", req.getBusinessUnit(), req.getTaskPlanMtsn(), gTaskCode.getTaskPlanMtsn()));
                updateInd = true;
            if (req.isIsDeleted()) {
                if (req.getRStatus().equals("A")) {
                    gTaskCode.setRStatus("I");
                }
                if (req.getRStatus().equals("I")) {
                    gTaskCode.setRStatus("A");
                }
            }
        }
        
        
        if (req.getRStatus()== null || isNew) {
            gTaskCode.setRStatus("A");
        }
        if (req.getAppliesToDM()== null || isNew) {
            gTaskCode.setAppliesToDM("F");
        } else if (req.getAppliesToDM() != null) {
            gTaskCode.setAppliesToDM(req.getAppliesToDM());
        }

        boolean res = dmTaskCodeDAO.saveDMTaskCode(gTaskCode, isNew);
        
        if (res) {
            if (updateInd) {
                if (req.isIsDeleted()) {
                    if (req.getRStatus().equals("I")) {
                        response.setMessage("RECORD_RE_ACTIVE");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                        response.setSuccess(res);
                    } else {
                        response.setMessage("RECORD_DELETED");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                        response.setSuccess(res);
                    }
                } else {
                    response.setMessage("RECORD_UPDATED");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    response.setSuccess(res);
                }
            } else {
                response.setMessage("RECORD_SAVE");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setSuccess(res);
            }
        }
        response.setSuccess(res);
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
        List<GTaskCode> result = dmTaskCodeDAO.getDMTaskCode(buList, req.getTaskCode(), req.getTaskDesc(), req.getTaskPlanCompletion(), req.getAppliesToDM(), rstat);
       int i = 0;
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

    public DmTaskCodeResponseDTO getDmTaskCodeList() {
        DmTaskCodeResponseDTO response = new DmTaskCodeResponseDTO();
        List<GTaskCode> dmTaskCodeList = dmTaskCodeDAO.getDMTaskCodeList();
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
