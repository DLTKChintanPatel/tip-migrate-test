// LINT_TAG 897453A7AFC33D28F7DFCFFEF4AA645C6FBBE72DF5C3DBC3713F332A4DC5A10D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.KeywordDAO;
import com.tiptech.tipqadatamodel.domain.GKeyword;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.KeywordRequestDTO;
import com.tiptech.tipqaservices.dto.KeywordResponseDTO;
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
/**
 *
 * @author Ryali
 */
@Service(value = "KeywordService")
@Scope("singleton")
public class KeywordService {

    final static Logger logger = LogManager.getLogger(KeywordService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private KeywordDAO keywordDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;

    public KeywordResponseDTO getGKeyword(KeywordRequestDTO req) {
        KeywordResponseDTO response = new KeywordResponseDTO();
        List<String> buList;
        if(req.getQueryLbu()) {
            buList = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        String rstat = req.getrStatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        List<GKeyword> result = keywordDAO.getGKeyword(buList, req.getKeyword(), rstat);
        response.setgKeywordList(result);

        return response;
    }

    public KeywordResponseDTO deleteGKeywordRecord(KeywordRequestDTO request) throws Exception {
        KeywordResponseDTO response = new KeywordResponseDTO();
        if(request.isIsReactivating()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(GKeyword.class,
                    "keyword", request.getGKeyword().getKeyword(), request.getBusinessUnit(), request.isIsNew(), request.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
        }
        GKeyword keyword = request.getGKeyword();
        keywordDAO.deleteOrReactivateGKeyword(keyword.getGKeywordPk(), userInfo.getLoginId(), dateUtils.getCurrentUTCDate());
        return response;
    }

    public KeywordResponseDTO updateKeyword(KeywordRequestDTO request) throws Throwable {
        KeywordResponseDTO response = new KeywordResponseDTO();

        GKeyword keyword = request.getGKeyword();

        List<String> businessUnits = new ArrayList<>();
        businessUnits = businessUnitService.getChildParentBusinessUnitList(request.getBusinessUnit());
        String rstat = keyword.getRStatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }


        if (request.isIsNew()) {
            String duplicateCodeFoundMessage = codeMaintenanceUtilService.isDuplicateCodeFound(GKeyword.class,
                    "keyword", request.getGKeyword().getKeyword(), request.getBusinessUnit(), request.isIsNew(), request.isIsReactivating());
            if (!isNullorEmpty(duplicateCodeFoundMessage)) {
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                response.setMessage(duplicateCodeFoundMessage);
                return response;
            }
            keyword.setRStatus(rstat);
        }
        keyword.setWhoModified(userInfo.getLoginId());
        keyword.setDateModified(dateUtils.getCurrentUTCDate());
        keywordDAO.saveOrUpdate(keyword);

        //Get again
        List<GKeyword> list = keywordDAO.getGKeyword(businessUnits, keyword.getKeyword(), rstat);

        if (list.isEmpty()) {
            response.setMessage("ERROR");
            return response;
        }
        GKeyword updated = list.get(0);
        response.setGKeyword(updated);
        
        return response;
    }

//    public KeywordResponseDTO getKeywordList() {
//        KeywordResponseDTO response = new KeywordResponseDTO();
//        List<GKeyword> gKeywordList = keywordDAO.getGKeywordList();
//        response.setgKeywordList(gKeywordList);
//        return response;
//    }
}
