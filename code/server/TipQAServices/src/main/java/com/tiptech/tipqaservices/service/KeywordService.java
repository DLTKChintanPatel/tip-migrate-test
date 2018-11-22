/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.DMCategoryDAO;
import com.tiptech.tipqadatamodel.dao.GApprGroupsToLoginRelDAO;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.KeywordDAO;
import com.tiptech.tipqadatamodel.dao.UserDAO;
import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.DmCategory;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.domain.GKeyword;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.DMCategoryListResponseDTO;
import com.tiptech.tipqaservices.dto.DMCategoryRequestDTO;
import com.tiptech.tipqaservices.dto.KeywordListResponseDTO;
import com.tiptech.tipqaservices.dto.KeywordRequestDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import java.util.HashSet;
import java.util.List;
import static java.util.Objects.isNull;
import java.util.Set;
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

@Service( value = "KeywordService" )
@Scope( "singleton" )
public class KeywordService {
    
     final static Logger logger = LogManager.getLogger(KeywordService.class);
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private DMCategoryDAO dmCategoryDAO;
    
    @Autowired
    private KeywordDAO keywordDAO;
    
    @Autowired
    private GApprGroupsToLoginRelDAO gApprGroupsToLoginRelDAO;
    
    @Autowired
    private GSetupDAO gSetupDAO;
    
    @Autowired
    private UserDAO userDAO;
    
    @Autowired
    private UserInfo userInfo;

    @Autowired
    private UserService userService;
    
    @Autowired
    private AccessControlDAO accessControlDao;
    
    
    
    public ResultDTO updateKeyword(KeywordRequestDTO req) throws Throwable {
        ResultDTO response = new ResultDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        GKeyword gKeyword = null;
        boolean isNew = false;
        if(req.getgKeywordPk()!=0){
            gKeyword = keywordDAO.getGKeyword(buList, req.getgKeywordPk(), "A");
        }
        else{
             gKeyword = keywordDAO.getGKeyword(buList, req.getgKeywordPk(), null);
        }
        if (gKeyword == null) {
            gKeyword = new GKeyword();
            PropertyHelper.copyProperties(req, gKeyword);
            isNew = true;
        } else {
            gKeyword.setKeyword(req.getKeyword());
            
            if(req.getAppliesToDm()!= null) {
                gKeyword.setAppliesToDm(req.getAppliesToDm());
            }
            
        }

        if(req.getRStatus() == null || isNew) {
            gKeyword.setRStatus("A");
        } else if(req.getRStatus() != null) {
            gKeyword.setRStatus(req.getRStatus());
        }
        
        if(req.getAppliesToDmViewer()== null || isNew) {
            gKeyword.setAppliesToDmViewer("F");
        } else if(req.getAppliesToDmViewer() != null) {
            gKeyword.setAppliesToDmViewer(req.getAppliesToDmViewer());
        }
        
        boolean res = keywordDAO.saveKeyword(gKeyword, isNew);

        response.setSuccess(res);
        return response;
    }
    
    
    
//    public DMCategoryListResponseDTO getDmCategory(DMCategoryRequestDTO req) {
//        DMCategoryListResponseDTO response = new DMCategoryListResponseDTO();
//
//        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
//        String rstat = req.getRStatus();
//        if(StringUtils.isEmpty(rstat)) {
//            rstat = "A";
//        }
//        List<DmCategory> result = dmCategoryDAO.getDMCategory(buList, req.getDmCategory(), req.getDmCategoryDesc(), req.getAppliesToDmViewer(), rstat);
//
//        response.setDmCategoryList(result);
//        
//        return response;
//   }
    
    public KeywordListResponseDTO deleteGKeywordRecord(KeywordRequestDTO request) throws Exception{
        KeywordListResponseDTO response = new KeywordListResponseDTO();
        
        List<GKeyword> gKeywordList = keywordDAO.deleteGKeyword(request.getgKeywordPk());
        if(!isNull(gKeywordList) && !gKeywordList.isEmpty()){
            
          response.setgKeywordList(gKeywordList);
            
        }
           
        return response;
    }
    
    public KeywordListResponseDTO getKeywordList(){
        KeywordListResponseDTO response = new KeywordListResponseDTO();
        List<GKeyword> gKeywordList = keywordDAO.getGKeywordList();
        response.setgKeywordList(gKeywordList);
        return response;
    }
    
    
    
}
