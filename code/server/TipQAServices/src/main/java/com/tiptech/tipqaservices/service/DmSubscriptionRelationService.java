// LINT_TAG BC791AAE22CA35CB5DD9C1A5D8162F5F877EDF69588DBE1F9771377044F6763D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DmSubscriptionRelationDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.DmSubscriptionRelation;
import com.tiptech.tipqadatamodel.dto.DmSubscriptionRelationRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ResultDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author CSD5597
 */
@Service(value = "DmSubscriptionRelationService")
@Scope("singleton")
public class DmSubscriptionRelationService {

    final static Logger logger = LogManager.getLogger(DmSubscriptionRelationService.class);

    @Autowired
    private DmSubscriptionRelationDAO dmSubscriptionRelationDAO;

    @Autowired
    UserDAO userDAO;

    public ResultDTO saveOrUpdateDmSubscriptionRel(DmSubscriptionRelationRequestDTO req) throws Exception, Throwable {
        ResultDTO response = new ResultDTO();
        String success = "";
        DmSubscriptionRelation dmSubscriptionRelation = null;
        for (DmSubscriptionRelation dmSubscriptionRelationObj : req.getDmSubscriptionRelationList()) {
            dmSubscriptionRelation = dmSubscriptionRelationDAO.getDmSubscriptionRel(req.getDmsn(), dmSubscriptionRelationObj.getLoginid(), dmSubscriptionRelationObj.getBusinessUnit());
            if (dmSubscriptionRelation != null && dmSubscriptionRelationObj.getDmSubscriptionRelationPk() == 0) {
                response.setMessage("DUPLICATE_LOGIN");
                return response;
            } else {
                if (!StringHelper.isNullorEmpty(dmSubscriptionRelationObj.getLoginid())) {
                    AcIds acIds = userDAO.getAcIds(dmSubscriptionRelationObj.getLoginid());
                    if (acIds == null) {
                        response.setMessage("LOGIN_IS_NOT_VALID");
                        return response;
                    }
                }
                dmSubscriptionRelationObj.setDmsn(req.getDmsn());
                dmSubscriptionRelationDAO.saveDmSubscriptionRelation(dmSubscriptionRelationObj);
                success = dmSubscriptionRelationObj.getDmSubscriptionRelationPk() != 0 ? "RECORD_UPDATE" : "RECORD_SAVE";
                response.setMessage(success);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
            }
        }
        return response;
    }

    public ResultDTO deleteDmSubscriptionRel(DmSubscriptionRelation req) throws Exception {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        isDeleted = dmSubscriptionRelationDAO.deleteDmSubscriptionRel(req);
        if (isDeleted) {
            response.setSuccess(isDeleted);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return response;
    }

}
