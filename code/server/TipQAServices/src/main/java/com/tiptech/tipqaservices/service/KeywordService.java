// LINT_TAG 5B8B5DE39426EC8DC0DF7818C2C29B73CF9E110D91DAA78517E4F030D76095C8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.KeywordDAO;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.GKeyword;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.KeywordListResponseDTO;
import com.tiptech.tipqaservices.dto.KeywordRequestDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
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
@Service(value = "KeywordService")
@Scope("singleton")
public class KeywordService {

    final static Logger logger = LogManager.getLogger(KeywordService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private KeywordDAO keywordDAO;

    public ResultDTO updateKeyword(KeywordRequestDTO req) throws Throwable {
        ResultDTO response = new ResultDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GKeyword gKeyword = null;
        boolean isNew = false;
        if (req.getgKeywordPk() != 0) {
            gKeyword = keywordDAO.getGKeyword(buList, req.getgKeywordPk(), req.getRstatus());
        } else {
            gKeyword = keywordDAO.getGKeyword(buList, req.getgKeywordPk(), null);
        }
        if (gKeyword == null) {
            gKeyword = new GKeyword();
            PropertyHelper.copyProperties(req, gKeyword);
            isNew = true;
        } else {
            gKeyword.setKeyword(req.getKeyword());
            if(req.isIsDeleted()){
                if(req.getRstatus().equals("A"))
                    gKeyword.setRStatus("I");
                if(req.getRstatus().equals("I"))
                    gKeyword.setRStatus("A");  
            }
        }


        if (req.getRstatus() == null || isNew) {
            gKeyword.setRStatus("A");
        }

        if (req.getAppliesToDmViewer() == null || isNew) {
            gKeyword.setAppliesToDmViewer("F");
        } else if (req.getAppliesToDmViewer() != null) {
            gKeyword.setAppliesToDmViewer(req.getAppliesToDmViewer());
        }
        boolean res = keywordDAO.saveKeyword(gKeyword, isNew);
        
        if(res){
            if(req.getgKeywordPk()!=0){
                if(req.isIsDeleted()){
                    if(req.getRstatus().equals("I")){
                        response.setMessage("RECORD_RE_ACTIVE");
                        response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                        response.setSuccess(res);
                    }else{
                    response.setMessage("RECORD_DELETED");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                     response.setSuccess(res);
                    }
                }else{
                    response.setMessage("RECORD_UPDATED");
                    response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                    response.setSuccess(res);
                }
            }else{
                response.setMessage("RECORD_SAVE");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
                response.setSuccess(res);
            }
        }
        
        response.setSuccess(res);
        return response;
    }

    public KeywordListResponseDTO getGKeyword(KeywordRequestDTO req) {
        KeywordListResponseDTO response = new KeywordListResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        String rstat = req.getRstatus();
        if (StringUtils.isEmpty(rstat)) {
            rstat = "A";
        }
        List<GKeyword> result = keywordDAO.getGKeyword(buList, req.getKeyword(), rstat);

        response.setgKeywordList(result);

        return response;
    }

    public KeywordListResponseDTO deleteGKeywordRecord(KeywordRequestDTO request) throws Exception {
        KeywordListResponseDTO response = new KeywordListResponseDTO();

        List<GKeyword> gKeywordList = keywordDAO.deleteGKeyword(request.getgKeywordPk());
        if (!isNull(gKeywordList) && !gKeywordList.isEmpty()) {

            response.setgKeywordList(gKeywordList);

        }
        return response;
    }

    public KeywordListResponseDTO getKeywordList() {
        KeywordListResponseDTO response = new KeywordListResponseDTO();
        List<GKeyword> gKeywordList = keywordDAO.getGKeywordList();
        response.setgKeywordList(gKeywordList);
        return response;
    }

}
