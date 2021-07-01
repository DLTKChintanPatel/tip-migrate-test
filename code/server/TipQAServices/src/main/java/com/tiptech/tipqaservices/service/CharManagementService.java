// LINT_TAG CFD4A747A00B5344DCED6C7AB4316FA28E06A7281A5CDC2EF566A79372AF7447
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CharManagementDAO;
import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.CharManagementSaveRequestDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service(value = "CharManagementService")
public class CharManagementService {

    final static Logger logger = LogManager.getLogger(CommonCodeMaintService.class);

    @Autowired
    private CharManagementDAO charManagementDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private DateUtils dateUtils;

    public CharManagementSaveRequestDTO saveOrUpdateCharManagement (CharManagementSaveRequestDTO request) {
        if (request.getNewRecord()) {
            GCharManagement newRecord = request.getCharManagement();
            newRecord.setRevision(1L);
            newRecord.setRStatus("A");
            newRecord.setWhoModified(userInfo.getLoginId());
            newRecord.setDateModified(dateUtils.getCurrentDBDate());
            charManagementDAO.saveOrUpdateCharManagement(newRecord);
            request.setCharManagement(charManagementDAO.getCharManagementRecord(newRecord.getDrawingNo(),
                    newRecord.getDrawingRev(), newRecord.getPartNumber(), newRecord.getPartRevision(), newRecord.getBusinessUnit()));
        }

        return request;
    }
}
