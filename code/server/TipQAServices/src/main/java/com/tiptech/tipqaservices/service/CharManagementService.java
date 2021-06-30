// LINT_TAG 6234411CA2C6147A6477A40992EBC80C4AD7CFABB84C3FC19E1260281677BF4F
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
            charManagementDAO.saveObject(newRecord);
            request.setCharManagement(newRecord);
        }
        return request;
    }
}
