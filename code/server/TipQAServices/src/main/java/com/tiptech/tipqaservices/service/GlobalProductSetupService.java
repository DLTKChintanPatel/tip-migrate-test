// LINT_TAG 305DE1F61097BCC53160C804A7AE41B8E7452B9FDC980E4F7D86FB12163E003F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.dao.UtilDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.GSetupDTO;
import com.tiptech.tipqaservices.dto.GSetupHistDTO;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service(value = "GlobalProductSetupService")
@Scope("singleton")
public class GlobalProductSetupService {

    final static Logger logger = LogManager.getLogger(GlobalProductSetupService.class);

    @Autowired
    private GSetupDAO gSetupDao;

    @Autowired
    private MemosDAO memosDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private UtilDAO utilDAO;

    public GSetupDTO getGSetup() {
        GSetupDTO response = new GSetupDTO();
        GSetup gSetup = gSetupDao.getGSetup();
        BeanUtils.copyProperties(gSetup, response);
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

    @Transactional
    public GSetupDTO updateGSetup(GSetupDTO request) throws Exception {
        // there is no 'update', we always create a new record
        Session session = sessionFactory.getCurrentSession();

        GSetupDTO response = new GSetupDTO();
        GSetup gSetup = gSetupDao.getGSetup(session);

        long newRevision = gSetup.getGsetupSn() + 1;
        Date now = utilDAO.getDBCurrentDate(session);

        GSetup newSetup = new GSetup();
        String[] ignore = {"GSetupPk", "gsetupSn"};
        PropertyHelper.copyProperties(gSetup, newSetup, ignore);

        //Do not copy following props
        String[] propertiesToIgnore = {"dbType", "dbUpdateRev", "companyId", "companyName", "location"};
        //Copy updated field from DTO
        PropertyHelper.copyProperties(request, newSetup, propertiesToIgnore);
        if(request.isIsCommentsUpdating()) {
            //businessUnit is not used for gSetup, so we use a hard coded business unit of '???'
            long mtsn = memosDAO.updateMemo(session, "AC", request.getCommentsText(), "???", request.getCommentsMtsn());
            newSetup.setCommentsMtsn(mtsn);
        }
        if(request.isIsClientEnabledModuleUpdating()) {
            //TODO - Save updates
        }
        //Update the revision
        newSetup.setGsetupSn(newRevision);
        newSetup.setRevisedBy(request.getLoginId());
        newSetup.setRevisionDate(now);
        //We always need to insert new row in db, so reset pk
        newSetup.setGSetupPk(0);
        //Save the object
        gSetupDao.saveGSetup(session, newSetup);
        //Copy updated property to DTO to send back to client. we must not send serial num back to client
        BeanUtils.copyProperties(newSetup, response);

        return response;
    }

}
