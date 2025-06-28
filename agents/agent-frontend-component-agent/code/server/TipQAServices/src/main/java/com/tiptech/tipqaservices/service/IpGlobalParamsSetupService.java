// LINT_TAG D5F1315D9226326549BB1D537F6E18B99C97494EF93FC9C87853EC9F2F0FC308
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.IpSetupDAO;
import com.tiptech.tipqadatamodel.domain.IpSetup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.IPSetupResponseDTO;
import com.tiptech.tipqaservices.dto.IpSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.IpSetupUpdateRequestDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
@Service( value = "IpGlobalParamsSetupService" )
@Scope( "singleton" )
public class IpGlobalParamsSetupService {
    
    final static Logger logger = LogManager.getLogger( IpGlobalParamsSetupService.class );
    
    @Autowired
    private IpSetupDAO ipSetupDAO;
    
    @Autowired
    private InspectionDAO inspectionDAO;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtil;
    
    public IpSetupListResponseDTO getIpSetupList(BaseRequestDTO request){
        IpSetupListResponseDTO response = new IpSetupListResponseDTO();
        response.setIpSetupList(ipSetupDAO.getIpSetupList(request.getBusinessUnit()));
        if(!isNull(response.getIpSetupList()) && !response.getIpSetupList().isEmpty()){
            response.getIpSetupList().get(0).setIsActive("T");
            for(int i=0;i<response.getIpSetupList().size();i++){
                response.getIpSetupList().get(i).setIsCommentRevised("F");
            }
        }
        return response;
    }
    
    public IpSetupUpdateRequestDTO saveUpdateIpSetup(IpSetupUpdateRequestDTO request) throws Exception{
        IpSetupUpdateRequestDTO response = new IpSetupUpdateRequestDTO();
        IpSetup requestData = request.getIpSetup();
        if(!isNull(requestData.getIsCommentRevised()) && requestData.getIsCommentRevised().equals("T")){
            long instMtsn = memoService.saveMemoHtml("IP", requestData.getBusinessUnit(), requestData.getCommentText(), requestData.getCommentsMtsn());
            requestData.setCommentsMtsn(instMtsn);
        }
        IpSetup ipSetupFromDb = inspectionDAO.getIpSetup(request.getBusinessUnit());
        String[] excludedProperties = {"revisionDate","ipSetupPk","isActive","isCommentRevised","commentText","ipsetupSn"};
        boolean isModified = (PropertyHelper.isModified(ipSetupFromDb, requestData, false, excludedProperties));
        if(isModified){
            requestData.setRevisedBy(userInfo.getLoginId());
            requestData.setRevisionDate(dateUtil.getCurrentUTCDate());
            requestData.setIpsetupSn(ipSetupFromDb.getIpsetupSn());
            ipSetupDAO.saveUpdateIpSetup(requestData);
            requestData.setIsActive("T");
            requestData.setIsCommentRevised("F");
        }
        else{
            response.setMessage("NO_MODIFICATION_MADE");
        }

        response.setIpSetup(requestData);
        return response;
    }

    public IPSetupResponseDTO getIpGlobalSetupParam(BaseRequestDTO request) {
        IPSetupResponseDTO response = new IPSetupResponseDTO();
        response.setIpSetup(ipSetupDAO.getIpSetup(request.getBusinessUnit()));
        return response;
    }
}
