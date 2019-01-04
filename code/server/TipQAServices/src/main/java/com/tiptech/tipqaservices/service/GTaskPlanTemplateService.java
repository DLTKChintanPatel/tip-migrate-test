// LINT_TAG 7437EF0FE62146EB292DF80E6258CE369BFFCBE09DEC8E306515D754C289DE26
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GTaskPlanTemplateDAO;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.dto.GTaskPlanTemplateUpperRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplateListResponseDTO;
import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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
                        gTaskPlanTemplateLower.setTaskPlanMTSN(memoService.saveMemo("G", req.getBusinessUnit(), gTaskPlanTemplateLower.getStringTaskPlanMTSN(), new Long(0)));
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
                        gTaskPlanTemplateLower.setTaskPlanMTSN(memoService.saveMemo("G", req.getBusinessUnit(), gTaskPlanTemplateLower.getStringTaskPlanMTSN(), gTaskPlanTemplateLowerExisted.getTaskPlanMTSN()));
                        }
                        if(gTaskPlanTemplateLower.getTemplateLLSN()==0){
                            gTaskPlanTemplateLower.setTaskPlanMTSN(memoService.saveMemo("G", req.getBusinessUnit(), gTaskPlanTemplateLower.getStringTaskPlanMTSN(), new Long(0)));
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

    public GTaskPlanTemplateListResponseDTO getGTaskPlanTemplate(GTaskPlanTemplateUpperRequestDTO req) {
        GTaskPlanTemplateListResponseDTO response = new GTaskPlanTemplateListResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GTaskPlanTemplateUpper> finalResult = new ArrayList<GTaskPlanTemplateUpper>();
        List<GTaskPlanTemplateLower> finalLowerResult = new ArrayList<GTaskPlanTemplateLower>();
        String rstat = req.getRstatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        List<GTaskPlanTemplateUpper> result = gTaskPlanTemplateDAO.getTemplateNameList(req.getTemplateName(), rstat, buList, req.getTemplateULSN(), req.getAppliesToDM());
        if (result.size() > 0) {
            for (GTaskPlanTemplateUpper gTaskPlanTemplateUpper : result) {

                for (GTaskPlanTemplateLower gTaskPlanTemplateLower : gTaskPlanTemplateUpper.getGtaskPlanTemplateLower()) {

                    gTaskPlanTemplateLower.setStringTaskPlanMTSN(getConvertedTextOfMemo("G", gTaskPlanTemplateLower.getBusinessUnit(), gTaskPlanTemplateLower.getTaskPlanMTSN(), null));
                    finalLowerResult.add(gTaskPlanTemplateLower);
                }

                finalResult.add(gTaskPlanTemplateUpper);
            }
        }
        response.setGtaskPlanTemplateUpper(finalResult);

        return response;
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
