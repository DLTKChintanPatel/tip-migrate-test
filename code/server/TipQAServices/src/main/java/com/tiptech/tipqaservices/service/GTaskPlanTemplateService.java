// LINT_TAG 7E85A4D8995257EF3E4B124949852CFD96AD0229772CD848C2B304B49E39F09E
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GTaskPlanTemplateDAO;
import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GTaskPlanTemplateLowerDetailsDTO;
import com.tiptech.tipqadatamodel.dto.GTaskPlanTemplateUpperRequestDTO;
import com.tiptech.tipqadatamodel.dto.validationAssignToDataResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.DmWhereUsedDTO;
import com.tiptech.tipqaservices.dto.GTaskPLanTemplateListRequestDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplateDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplateListResponseDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplateLowerListResponseDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplateUpperResponseDTO;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplatesResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.lang.reflect.InvocationTargetException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
/**
 *
 * @author Vinod Odapally
 */
@Service(value = "GTaskPlanTemplateService")
@Scope("singleton")
public class GTaskPlanTemplateService {

    final static Logger logger = LogManager.getLogger(GTaskPlanTemplateService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private GTaskPlanTemplateDAO gTaskPlanTemplateDAO;

    @Autowired
    private MemoService memoService;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private NonconformanceService nonconformanceService;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    @Autowired
    private DMDocumentService dmDocumentService;

    public GTaskPlanTemplatesResponseDTO getTaskPlanTemplate(GTaskPLanTemplateListRequestDTO request) {
        GTaskPlanTemplatesResponseDTO response = new GTaskPlanTemplatesResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<GTaskPlanTemplateUpper> gTaskPlanTemplateUpperList = gTaskPlanTemplateDAO.getTaskPlanTemplate(request.getTemplateName(),
                request.getTemplateDesc(), request.getAppliesToDM(), request.getAppliesToAPQ(), request.getAppliesToCM(), request.getRStatus(), businessUnitList);

        List<GTaskPlanTemplateDTO> taskPlanTemplateDtoList = new ArrayList();
        if (!gTaskPlanTemplateUpperList.isEmpty()) {
            for (GTaskPlanTemplateUpper gTaskPlanTemplateUpper : gTaskPlanTemplateUpperList) {
                GTaskPlanTemplateDTO temp = new GTaskPlanTemplateDTO();
                List<GTaskPlanTemplateLowerDetailsDTO> taskPlanLowerList = gTaskPlanTemplateDAO.getGTaskPlanTemplateLowerList(gTaskPlanTemplateUpper.getTemplateULSN(), businessUnitList);
                temp.setGTaskPlanTemplateUpper(gTaskPlanTemplateUpper);
                temp.setGTaskPlanTemplateLower(taskPlanLowerList);
                taskPlanTemplateDtoList.add(temp);
            }
        }

        response.setTaskPlanTemplates(taskPlanTemplateDtoList);
        return response;
    }

    public ResultDTO saveOrUpdateGTaskPlanTempalte(GTaskPlanTemplateUpperRequestDTO req) throws Throwable {
        ResultDTO response = new ResultDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GTaskPlanTemplateUpper gTaskPlanTemplateUpper = new GTaskPlanTemplateUpper();
        gTaskPlanTemplateUpper = gTaskPlanTemplateDAO.getGTaskPlanTemplate(buList, req.getTemplateName(), req.getTemplateULSN(), req.getRstatus());
        if (gTaskPlanTemplateUpper != null && req.getTemplateULSN() == 0) {
            response.setMessage("DUPLICATE_TEMPLATE_NAME");
        } else {
            if (req.getTemplateULSN() == 0) {
                gTaskPlanTemplateUpper = new GTaskPlanTemplateUpper();
                PropertyHelper.copyProperties(req, gTaskPlanTemplateUpper);
                gTaskPlanTemplateUpper.setRStatus("A");
               if (gTaskPlanTemplateUpper.getGtaskPlanTemplateLower()!= null && gTaskPlanTemplateUpper.getGtaskPlanTemplateLower().size() > 0 ) {
                    List<GTaskPlanTemplateLower> gtaskPlanTemplateLoweList = new ArrayList<GTaskPlanTemplateLower>();
                    for (GTaskPlanTemplateLower gTaskPlanTemplateLower : gTaskPlanTemplateUpper.getGtaskPlanTemplateLower()) {
                        gTaskPlanTemplateLower.setTaskPlanMtsn(memoService.saveMemo("G", req.getBusinessUnit(), gTaskPlanTemplateLower.getStringTaskPlanMtsn(), 0L));
                        gtaskPlanTemplateLoweList.add(gTaskPlanTemplateLower);
                    }
                    gTaskPlanTemplateUpper.setGtaskPlanTemplateLower(gtaskPlanTemplateLoweList);

                }
                boolean trueOFalse = gTaskPlanTemplateDAO.saveOrUpdateGTaskPlanTemplate(gTaskPlanTemplateUpper);
                if (trueOFalse) {
                    response = forAllmessages(req);
                }
            } else {
                gTaskPlanTemplateUpper.setTemplateDesc(req.getTemplateDesc());
                if (req.isIsDeleted()) {
                    if (req.getRstatus().equals("A")) {
                        gTaskPlanTemplateUpper.setRStatus("I");
                    }
                    if (req.getRstatus().equals("I")) {
                        gTaskPlanTemplateUpper.setRStatus("A");
                    }
                }
                 if (req.getGtaskPlanTemplateLower().size() > 0) {
                    List<GTaskPlanTemplateLower> gtaskPlanTemplateLoweList = new ArrayList<GTaskPlanTemplateLower>();
                    for (GTaskPlanTemplateLower gTaskPlanTemplateLower : req.getGtaskPlanTemplateLower()) {
                        GTaskPlanTemplateLower gTaskPlanTemplateLowerExisted = null;
                        gTaskPlanTemplateLowerExisted = gTaskPlanTemplateDAO.getGTaskPlanTemplateLowerData(gTaskPlanTemplateLower.getTemplateLLSN(), gTaskPlanTemplateLower.getBusinessUnit());
                        if(gTaskPlanTemplateLower.getTemplateLLSN()!=0){
                        gTaskPlanTemplateLower.setTaskPlanMtsn(memoService.saveMemo("G", req.getBusinessUnit(), gTaskPlanTemplateLower.getStringTaskPlanMtsn(), gTaskPlanTemplateLowerExisted.getTaskPlanMtsn()));
                        }
                        if(gTaskPlanTemplateLower.getTemplateLLSN()==0){
                            gTaskPlanTemplateLower.setTaskPlanMtsn(memoService.saveMemo("G", req.getBusinessUnit(), gTaskPlanTemplateLower.getStringTaskPlanMtsn(), 0L));
                        }
                        
                        gtaskPlanTemplateLoweList.add(gTaskPlanTemplateLower);
                    }
                    gTaskPlanTemplateUpper.setGtaskPlanTemplateLower(gtaskPlanTemplateLoweList);

                }
                boolean trueOFalse = gTaskPlanTemplateDAO.saveOrUpdateGTaskPlanTemplate(gTaskPlanTemplateUpper);
                if (trueOFalse) {
                    response = forAllmessages(req);
                }
            }
        }
        return response;
    }

    public GTaskPlanTemplateListResponseDTO getGTaskPlanTemplateUpperList(GTaskPlanTemplateUpperRequestDTO req) {
        GTaskPlanTemplateListResponseDTO response = new GTaskPlanTemplateListResponseDTO();

        List<String> buList;
        if(req.getQueryLbu()){
            buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        String rstat = req.getRstatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        List<GTaskPlanTemplateUpper> result = gTaskPlanTemplateDAO.getGTaskPlanTemplateUpperList(req.getTemplateName(), req.getTemplateDesc(), req.getAppliesToDM(), req.getAppliesToAPQ(), rstat, buList, req.getAppliesToCM());
        response.setGtaskPlanTemplateUpper(result);
        return response;
    }
    
    public GTaskPlanTemplateUpperResponseDTO saveOrUpdateGTaskPlanTemplateUpper(GTaskPlanTemplateUpperResponseDTO req) throws Throwable {
        GTaskPlanTemplateUpperResponseDTO response = new GTaskPlanTemplateUpperResponseDTO();

        if(req.isIsNew() || req.isIsReactivating()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFoundWithCompositeKeyField(
                    GTaskPlanTemplateUpper.class,
                    "templateName",
                    req.getTaskTemplate().getTemplateName(),
                    req.getBusinessUnit(),
                    req.isIsNew(),
                    req.isIsReactivating(),
                    "gTaskPlanTemplateUpperId", false);

            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }

        GTaskPlanTemplateUpper gTaskPlanTemplateUpper = req.getTaskTemplate();
        gTaskPlanTemplateUpper.setDateModified(dateUtils.getCurrentUTCDate());
        gTaskPlanTemplateUpper.setWhoModified(userInfo.getLoginId());
        if(req.isIsNew()) {
            ZNextId gTaskPlanTemplateUpperNext = null;
            gTaskPlanTemplateUpperNext = gTaskPlanTemplateDAO.getNext("G_TASK_PLAN_TEMPLATE_UPPER", gTaskPlanTemplateUpper.getBusinessUnit(), "TEMPLATE_ULSN");
            gTaskPlanTemplateUpper.setTemplateULSN(gTaskPlanTemplateUpperNext.getNextId());
            gTaskPlanTemplateDAO.saveOrUpdate(gTaskPlanTemplateUpper);
        } else {
            gTaskPlanTemplateDAO.saveOrUpdate(gTaskPlanTemplateUpper);
        }
        gTaskPlanTemplateUpper = gTaskPlanTemplateDAO.getGTaskPlanTemplate(Arrays.asList(req.getBusinessUnit()), req.getTaskTemplate().getTemplateName(), req.getTaskTemplate().getTemplateULSN(), req.getTaskTemplate().getRStatus());
        response.setTaskTemplate(gTaskPlanTemplateUpper);
        List<String> buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        List<GTaskPlanTemplateLowerDetailsDTO> lowerRecordList = gTaskPlanTemplateDAO.getGTaskPlanTemplateLowerList(
                gTaskPlanTemplateUpper.getTemplateULSN(), buList);
        List<DmWhereUsedDTO> dmWhereUsedDTOList = new ArrayList<>();
        for (GTaskPlanTemplateLowerDetailsDTO lowerRecord : lowerRecordList) {
            dmWhereUsedDTOList.add(new DmWhereUsedDTO(lowerRecord.getAttachGrpTaskPlan(), "G",
                    lowerRecord.getBusinessUnit(), gTaskPlanTemplateUpper.getRStatus(), false));
        }
        dmDocumentService.deleteOrReactivateDmWhereUsedList(dmWhereUsedDTOList);
        return response;
    }
    
    public GTaskPlanTemplateLowerListResponseDTO getGTaskPlanTemplateLowerList(GTaskPlanTemplateUpperRequestDTO req) {
        GTaskPlanTemplateLowerListResponseDTO response = new GTaskPlanTemplateLowerListResponseDTO();
        List<String> buList;
        if(req.getQueryLbu()){
            buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GTaskPlanTemplateLowerDetailsDTO> result = gTaskPlanTemplateDAO.getGTaskPlanTemplateLowerList(req.getTemplateULSN(), buList);
        response.setLowerTemplateList(result);
        return response;
    }
    
    public GTaskPlanTemplateLowerListResponseDTO saveOrUpdateOrDeleteGTaskPlanTemplateLowerList(GTaskPlanTemplateLowerListResponseDTO req) throws IllegalAccessException, InvocationTargetException, SQLException, Exception {
        GTaskPlanTemplateLowerListResponseDTO response = new GTaskPlanTemplateLowerListResponseDTO();
        List<String> buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<GTaskPlanTemplateLowerDetailsDTO> relationList = req.getLowerTemplateList();
        List<GTaskPlanTemplateLowerDetailsDTO> resultList = new ArrayList<>();
        for(GTaskPlanTemplateLowerDetailsDTO relation: relationList){
            GTaskPlanTemplateLower lowerRecord = new GTaskPlanTemplateLower();
            org.apache.commons.beanutils.BeanUtils.copyProperties(lowerRecord, relation);
            if(req.isIsDeleting()) {
                gTaskPlanTemplateDAO.deleteObject(lowerRecord);
                DmWhereUsedDTO dmWhereUsedDTO = new DmWhereUsedDTO(lowerRecord.getAttachGrpTaskPlan(), "G",
                        lowerRecord.getBusinessUnit(), null, true);
                dmDocumentService.deleteOrReactivateDmWhereUsedList(List.of(dmWhereUsedDTO));
            } else {
                GTaskCode currentTaskCode = new GTaskCode();
                if(isNullorEmpty(lowerRecord.getTaskCode())) {
                    response.setMessage("INVALID_TASK_CODE");
                    continue;
                } else {
                    currentTaskCode = gTaskPlanTemplateDAO.getUniqueGTaskCode(lowerRecord.getTaskCode(), buList, req.getAppliesTo());
                    if(currentTaskCode == null) {
                        response.setMessage("INVALID_TASK_CODE");
                        continue;
                    }
                }
                
//                GTaskPlanTemplateLowerDetailsDTO duplicateLower = gTaskPlanTemplateDAO.getSingleGTaskPlanTemplateLower(
//                        lowerRecord.getTemplateULSN(), lowerRecord.getTaskCode(), buList);
//                if(!"T".equals(relation.getIsUpdating()) && (req.isIsNew() || req.isMultipleInsert()) && duplicateLower != null) {
//                    response.setIsDuplicate(true);
//                    response.setMessage("A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER");
//                    continue;
//                } else if (!"T".equals(relation.getIsUpdating()) && (!(req.isIsNew() || req.isMultipleInsert())) && duplicateLower != null && lowerRecord.getTemplateLLSN() != duplicateLower.getTemplateLLSN()) {
//                    response.setIsDuplicate(true);
//                    response.setMessage("A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER");
//                    continue;
//                }
                if(!isNullorEmpty(lowerRecord.getAssignTo())){
                   validationAssignToDataResponseDTO validationResp = nonconformanceService.validateAssignToData(lowerRecord.getAssignTo());
                    if(!isNullorEmpty(validationResp.getMessage())){
                       response.setMessage(validationResp.getMessage());
                       continue;
                    } 
                }
                lowerRecord.setDateModified(dateUtils.getCurrentUTCDate());
                lowerRecord.setWhoModified(userInfo.getLoginId());
                lowerRecord.setTaskDesc(currentTaskCode.getTaskDesc());
                lowerRecord.setTaskPlanMtsn(handleMemoTextForSaveOrUpdateTaskPlanLower(lowerRecord, currentTaskCode, req));
                lowerRecord.setOrigBusinessUnit(currentTaskCode.getBusinessUnit());
                if (!"T".equals(relation.getIsUpdating()) && (req.isIsNew() || req.isMultipleInsert())) {
                    ZNextId gTaskPlanTemplateLowerNext = null;
                    gTaskPlanTemplateLowerNext = gTaskPlanTemplateDAO.getNext("G_TASK_PLAN_TEMPLATE_LOWER", lowerRecord.getBusinessUnit(), "TEMPLATE_LLSN");
                    lowerRecord.setTemplateLLSN(gTaskPlanTemplateLowerNext.getNextId());
                    gTaskPlanTemplateDAO.saveOrUpdate(lowerRecord);
                } else {
                    gTaskPlanTemplateDAO.saveOrUpdate(lowerRecord);
                }
            }
        }
        if (!isNull(relationList) && relationList.size() > 0) {
            long templateUlsn = relationList.get(0).getTemplateULSN();
            resultList = gTaskPlanTemplateDAO.getGTaskPlanTemplateLowerList(templateUlsn, buList);
        }
        response.setLowerTemplateList(resultList);
        return response;
    }
    
    public long handleMemoTextForSaveOrUpdateTaskPlanLower(GTaskPlanTemplateLower lowerRecord, GTaskCode taskCode, GTaskPlanTemplateLowerListResponseDTO req) {
        long mtsn = 0;
        if(req.isMultipleInsert()) {
            MemoRequestDTO memoRequestDTO = new MemoRequestDTO("G", "A", isNull(taskCode.getTaskPlanMtsn()) ? 0L : taskCode.getTaskPlanMtsn());
            memoRequestDTO.setBusinessUnit(taskCode.getBusinessUnit());
            String memoText = memoService.getMemoText(memoRequestDTO, taskCode.getBusinessUnit()).getText();
            mtsn = memoService.saveMemo("G", req.getBusinessUnit(), memoText, 0L);
        } else {
            mtsn = lowerRecord.getTaskPlanMtsn() == null ? 0L: ((Number)lowerRecord.getTaskPlanMtsn()).longValue();
            if(req.isTemplateTextUpdated()) {
                mtsn = memoService.saveMemo("G", req.getBusinessUnit(), req.getTemplateText(), lowerRecord.getTaskPlanMtsn());
            }
        }
        return mtsn;
    }

    public ResultDTO forAllmessages(GTaskPlanTemplateUpperRequestDTO req) {
        ResultDTO response = new ResultDTO();
        boolean success = true;
        if (req.getTemplateULSN() != 0) {
            if (req.isIsDeleted()) {
                if (req.getRstatus().equals("I")) {
                    response.setMessage("RECORD_RE_ACTIVE");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    response.setSuccess(success);
                } else {
                    response.setMessage("RECORD_DELETED");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    response.setSuccess(success);
                }
            } else {
                response.setMessage("RECORD_UPDATED");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setSuccess(success);
            }
        } else {
            response.setMessage("RECORD_SAVE");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            response.setSuccess(success);
        }
        return response;

    }

    public String getConvertedTextOfMemo(String moduleType, String businessUnit, Long taskPlanMtsn, String RStatus) {
        String memoText = "";
        MemoRequestDTO memoRequestDTO = new MemoRequestDTO();
        MemoResponseDTO memoResponseDTO = null;

        memoRequestDTO.setModuleType(moduleType);
        memoRequestDTO.setBusinessUnit(businessUnit);
        memoRequestDTO.setMtsn(taskPlanMtsn != null ? taskPlanMtsn : 0L);
        memoRequestDTO.setrStatus(RStatus);
        memoResponseDTO = memoService.getMemoText(memoRequestDTO, businessUnit, false);
        memoText = memoResponseDTO.getText();

        return memoText;
    }

}
