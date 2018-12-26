// LINT_TAG 910425F96DDA224D3BFC6298722F3A2FE71227485C2563804D1750086DC4BE08
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiFirstRcptHist;
import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.dto.RIMasterRequestDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import java.util.Date;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.codehaus.plexus.util.StringUtils;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;

/**
 *
 * @author Paul
 */
@Repository(value = "RiMasterDAO")
public class RiMasterDAO extends BaseDAO {
    
    public List<RiMaster> getRiMaster(Session session, RIMasterRequestDTO req) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiMaster> criteria = builder.createQuery(RiMaster.class);
        Root<RiMaster> root = criteria.from(RiMaster.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), req.getBusinessUnit()),
                builder.equal(root.get("partNumber"), req.getPartNumber()),
                builder.equal(root.get("partRevision"), req.getPartRevision()),
                builder.equal(root.get("supplier"), req.getSupplier()),
                builder.equal(root.get("siteCode"), req.getSiteCode()),
                builder.equal(root.get("manufacturer"), req.getManufacturer()),
                builder.equal(root.get("partFamily"), req.getPartFamily())
        );
        List<RiMaster> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
    public RiMaster getRiMaster(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiMaster> criteria = builder.createQuery(RiMaster.class);
        Root<RiMaster> root = criteria.from(RiMaster.class);
        criteria.select(root).where(
                builder.equal(root.get("riMasterPk"), pk)
        );
        List<RiMaster> mlist = session.createQuery(criteria).getResultList();
        if(mlist.isEmpty()){
            return null;
        }
        return mlist.get(0);
    }
    
    public RiMaster saveRiMaster(Session session, RiMaster riMaster, String login) throws Exception {
        boolean firstHist = false;
        Date now = dateUtils.getCurrentDBDate();
        if(riMaster.getRiMasterPk() == 0) {
            // new record
            session.save(riMaster);
            if(riMaster.getFrstRcptDateMod() != null) {
                firstHist = true;
                
                riMaster.setFirstDate(now);
                riMaster.setFrstRcptDateMod(now);
                riMaster.setFrstRcptWhoMod(login);
                riMaster.setFrstRcptRev(1L);
                riMaster.setUseAsFirstRcpt("T");
            }
        } else {
            
            RiMaster orig = getRiMaster(session, riMaster.getRiMasterPk());
            Date odate = orig.getFrstRcptDateMod();
            String owho = orig.getFrstRcptWhoMod();
            Long orev = orig.getFrstRcptRev();
            if(!TipUtils.longEqual(orev, riMaster.getFrstRcptRev()) ||
                !TipUtils.dateEqual(odate, riMaster.getFrstRcptDateMod()) ||
                !StringUtils.equals(owho, riMaster.getFrstRcptWhoMod())) {
                firstHist = true;
                riMaster.setFrstRcptRev(orev + 1);
                riMaster.setFrstRcptWhoMod(login);
                riMaster.setFrstRcptDateMod(now);
            }
            
            session.update(riMaster);
        }
        if(firstHist) {
            RiFirstRcptHist hist = new RiFirstRcptHist();
            PropertyHelper.copyProperties(riMaster, hist);
            hist.setRevision(riMaster.getFrstRcptRev());
            hist.setDateModified(riMaster.getFrstRcptDateMod());
            hist.setWhoModified(riMaster.getFrstRcptWhoMod());
            
            session.saveOrUpdate(hist);
        }
        return riMaster;
    }
    
}
