// LINT_TAG 8721AF09C3CD9A272422CE844A2995592A8C502794B842D161BB9E00A5230114
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GTaskPlanTemplateDAO;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateUpper;
import com.tiptech.tipqadatamodel.dto.GTaskPlanTemplateUpperRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.GTaskPlanTemplateListResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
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
                if(req.getGtaskPlanTemplateLower().size()>0){
                gTaskPlanTemplateUpper.setGtaskPlanTemplateLower(req.getGtaskPlanTemplateLower());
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
        String rstat = req.getRstatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        List<GTaskPlanTemplateUpper> result = gTaskPlanTemplateDAO.getTemplateNameList(req.getTemplateName(), rstat, buList,req.getTemplateULSN());

        response.setGtaskPlanTemplateUpper(result);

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
}
