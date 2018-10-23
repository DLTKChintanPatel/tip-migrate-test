// LINT_TAG 3C221EC9817879016BAFB724CCEE578DCC103EF251DB7AC2F542CE6F1D25B4A0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.GSetupDTO;
import com.tiptech.tipqaservices.dto.GSetupHistDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service( value = "GlobalProductSetupService" )
@Scope( "singleton" )
public class GlobalProductSetupService {
    
    final static Logger logger = LogManager.getLogger( GlobalProductSetupService.class );

    @Autowired
    private GSetupDAO gSetupDao;
    
    @Autowired
    private DateUtils dateUtils;
    
    public GSetupDTO getGSetup() {
        GSetupDTO response = new GSetupDTO();
        GSetup gSetup = gSetupDao.getGSetup();
        BeanUtils.copyProperties(gSetup, response);
        
        //TODO - Get the comment
//        MemoRequestDTO memoReq = new MemoRequestDTO();
//        memoReq.setModuleType( "AC" );
//        memoReq.setMtsn( response.getCommentsMtsn());
//        memoReq.setrStatus( "A" );
//        memoReq.setBusinessUnit( userInfo.getBusinessUnit() );
//        response.setCommentsText(memoService.getMemoText(memoReq, userInfo.getBusinessUnit()).getText());
        return response;
    }
    
    public GSetupHistDTO getGSetupHist() {
        GSetupHistDTO response = new GSetupHistDTO();
        List<GSetup> gSetupHist = gSetupDao.getGSetupHist();
        List<GSetupDTO> gSetupHistDto = new ArrayList<>();
        for(GSetup gSetup : gSetupHist) {
            GSetupDTO gSetupDto = new GSetupDTO();
            BeanUtils.copyProperties(gSetup, gSetupDto);
            gSetupHistDto.add(gSetupDto);
        }
        response.setgSetupHist(gSetupHistDto);
        return response;
    }
    
    public GSetupDTO updateGSetup(GSetupDTO request) throws SQLException {
        GSetupDTO response = new GSetupDTO();
        GSetup gSetup = gSetupDao.getGSetup();
        long newRevision = gSetup.getGsetupSn() + 1;
        Date now = dateUtils.getCurrentDBDate();
        
        //Do not copy following props
        String[] propertiesToIgnore = {"dbType", "dbUpdateRev", "companyId", "companyName", "location"};
        //Copy updated field from DTO
        PropertyHelper.copyProperties(request, gSetup, propertiesToIgnore);
        if(request.isIsCommentsUpdating()) {
            //TODO - Save comments
        }
        if(request.isIsClientEnabledModuleUpdating()) {
            //TODO - Save updates
        }
        //Update the revision
        gSetup.setGsetupSn(newRevision);
        gSetup.setRevisedBy(request.getLoginId());
        gSetup.setRevisionDate(now);
        //We always need to insert new row in db, so reset pk
        gSetup.setGSetupPk(0);
        //Save the object
        gSetupDao.saveOrUpdate(gSetup);
        //Copy updated property to DTO to send back to client. we must not send serial num back to client
        BeanUtils.copyProperties(gSetup, response);
        
        return response;
    }

}
