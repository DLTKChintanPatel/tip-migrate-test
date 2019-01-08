// LINT_TAG 539D057214534464539DEA59A455AAC360E0A3065D85BCCDBD4CBB544CE59F37
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiFirstRcptHist;
import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.domain.RiSkipLotHist;
import com.tiptech.tipqadatamodel.dto.RIMasterRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiMasterQueryResultRecordDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqadatamodel.util.TipUtils;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.codehaus.plexus.util.StringUtils;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Repository(value = "RiMasterDAO")
public class RiMasterDAO extends BaseDAO {
    
    public RiMaster getRiMaster(Session session, RIMasterRequestDTO req) {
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
        List<RiMaster> list = session.createQuery(criteria).getResultList();
        
        if(list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }
    
    public RiMaster getRiMaster(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiMaster> criteria = builder.createQuery(RiMaster.class);
        Root<RiMaster> root = criteria.from(RiMaster.class);
        criteria.select(root).where(
                builder.equal(root.get("riMasterPk"), pk)
        );
        List<RiMaster> mlist = session.createQuery(criteria).getResultList();
        if(mlist.isEmpty()) {
            return null;
        }
        return mlist.get(0);
    }
    
    public RiMaster saveRiMaster(Session session, RiMaster riMaster, String login) throws Exception {
        boolean firstHist = false;
        boolean skipHist = false;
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
            if("T".equals(riMaster.getUseAsSkipLot())) {
                riMaster.setSkipRev(Long.valueOf(1L));
                skipHist = true;
            }
        } else {
            
            RiMaster orig = getRiMaster(session, riMaster.getRiMasterPk());
            
            Date odate = orig.getFrstRcptDateMod();
            String owho = orig.getFrstRcptWhoMod();
            Long orev = orig.getFrstRcptRev();
            if(!TipUtils.longEqual(orev, riMaster.getFrstRcptRev())
                    || !TipUtils.dateEqual(odate, riMaster.getFrstRcptDateMod())
                    || !StringUtils.equals(owho, riMaster.getFrstRcptWhoMod())
                    || !TipUtils.stringEqual(orig.getForceFOnNextR(), riMaster.getForceFOnNextR())) {
                firstHist = true;
                riMaster.setFrstRcptRev(orev + 1);
                riMaster.setFrstRcptWhoMod(login);
                riMaster.setFrstRcptDateMod(now);
            }
            
            if(!TipUtils.longEqual(orig.getLastSkipSn(), riMaster.getLastSkipSn())
                    || !TipUtils.longEqual(orig.getLotsSkipped(), riMaster.getLotsSkipped())
                    || !TipUtils.longEqual(orig.getOverrideDays(), riMaster.getOverrideDays())
                    || !TipUtils.longEqual(orig.getQualLotsCompl(), riMaster.getQualLotsCompl())
                    || !TipUtils.longEqual(orig.getQualLotsReq(), riMaster.getQualLotsReq())
                    || !TipUtils.longEqual(orig.getSkipFrequency(), riMaster.getSkipFrequency())
                    || !TipUtils.stringEqual(orig.getAllowSkipLotTmpl(), riMaster.getAllowSkipLotTmpl())
                    || !TipUtils.stringEqual(orig.getSkipChngReason(), riMaster.getSkipChngReason())
                    || !TipUtils.stringEqual(orig.getUseAsSkipLot(), riMaster.getUseAsSkipLot())
                    || !TipUtils.dateEqual(orig.getLastInspection(), riMaster.getLastInspection())
                    || !TipUtils.dateEqual(orig.getLastSkipDate(), riMaster.getLastSkipDate())) {
                skipHist = true;
                riMaster.setSkipRev(orig.getSkipRev() + 1);
                riMaster.setSkipDateMod(now);
                riMaster.setSkipWhoMod(login);
            }
            
            session.update(riMaster);
        }
        if(firstHist) {
            RiFirstRcptHist hist = new RiFirstRcptHist();
            PropertyHelper.copyProperties(riMaster, hist);
            hist.setRevision(riMaster.getFrstRcptRev());
            hist.setDateModified(riMaster.getFrstRcptDateMod());
            hist.setWhoModified(riMaster.getFrstRcptWhoMod());
            
            session.save(hist);
        }
        if(skipHist) {
            RiSkipLotHist hist = new RiSkipLotHist();
            PropertyHelper.copyProperties(riMaster, hist);
            hist.setRevision(riMaster.getSkipRev());
            hist.setDateModified(riMaster.getSkipDateMod());
            hist.setWhoModified(riMaster.getSkipWhoMod());
            
            session.save(hist);
        }
        return riMaster;
    }
    
    @Transactional
    public List<RiMasterQueryResultRecordDTO> getRiMasterQueryResultList(String businessUnit, String partNumber, String partRevision, String supplier, String siteCode, String manufacturer, String partFamily, String partCriticalityCode, Date dateOfFirstReceipt,
            String currentLevel, String previous, String changeDirection, String revisedBy, String changeSource, String reasonChangedSampling, String currentLevelRevision, Date dateRevised,
            Long lotsSkipped, Long qualificationLots, Long skipLots, String reasonChangedSkipLot, Long qualifyingLotsRequested, Long overrideNumberOfDays, Date dateLastInspected, Date dateLastSkipped, String discontinueSampling, String recordUsedInSampling, String recordUsedInFirstReceiptChecking, String recordUsedInSkipLotChecking) {
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT RI_MASTER.*,\n"
                + "         G_ITEM_MASTER.PART_CRITICALITY_CODE,\n"
                + "         RI_SAMP_LEVEL.PLAN_CODE,\n"
                + "         RI_SAMP_LEVEL.CURR_LEVEL,\n"
                + "         RI_SAMP_LEVEL.PREV_LEVEL,\n"
                + "         RI_SAMP_LEVEL.CHANGE_DIRECTION,\n"
                + "         RI_SAMP_LEVEL.CHANGE_ID,\n"
                + "         RI_SAMP_LEVEL.CHANGE_DATE,\n"
                + "         RI_SAMP_LEVEL.CHANGE_SOURCE,\n"
                + "         RI_SAMP_LEVEL.CHANGE_REASON,\n"
                + "         RI_SAMP_LEVEL.CURR_LVL_REV,\n"
                + "         RI_SAMP_LEVEL.USE_AS_SAMP,\n"
                + "         RI_SAMP_LEVEL.DISCONTINUE,\n"
                + "         RI_SAMP_LEVEL.CHANGE_EVENT\n"
                + "    FROM RI_MASTER RI_MASTER\n"
                + "         LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER\n"
                + "             ON     (RI_MASTER.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n"
                + "                AND (G_ITEM_MASTER.BUSINESS_UNIT IN ('ORA', 'MBU'))\n"
                + "         LEFT JOIN RI_SAMP_LEVEL RI_SAMP_LEVEL\n"
                + "             ON     (RI_MASTER.RI_MASTER_PK = RI_SAMP_LEVEL.RI_MASTER_PK)\n"
                + "                AND (RI_MASTER.BUSINESS_UNIT = RI_SAMP_LEVEL.BUSINESS_UNIT)\n"
                + "   WHERE (RI_MASTER.BUSINESS_UNIT = :businessUnit)");
        
        if(!isNullorEmpty(partNumber)) {
            if(partNumber.contains("%") || partNumber.contains("_")) {
                sql.append(" AND (RI_MASTER.PART_NUMBER like :partNumber)");
            } else {
                sql.append(" AND (RI_MASTER.PART_NUMBER = :partNumber)");
            }
        }
        
        if(!isNullorEmpty(partRevision)) {
            if(partRevision.contains("%") || partRevision.contains("_")) {
                sql.append(" AND (RI_MASTER.PART_REVISION like :partRevision)");
            } else {
                sql.append(" AND (RI_MASTER.PART_REVISION = :partRevision)");
            }
        }
        
        if(!isNullorEmpty(supplier)) {
            if(supplier.contains("%") || supplier.contains("_")) {
                sql.append(" AND (RI_MASTER.SUPPLIER = :supplier)");
            } else {
                sql.append(" AND (RI_MASTER.SUPPLIER = :supplier)");
            }
        }
        
        if(!isNullorEmpty(siteCode)) {
            if(siteCode.contains("%") || siteCode.contains("_")) {
                sql.append(" AND (RI_MASTER.SITE_CODE = :siteCode)");
            } else {
                sql.append(" AND (RI_MASTER.SITE_CODE = :siteCode)");
            }
        }
        
        if(!isNullorEmpty(manufacturer)) {
            if(manufacturer.contains("%") || manufacturer.contains("_")) {
                sql.append(" AND (RI_MASTER.MANUFACTURER = :manufacturer)");
            } else {
                sql.append(" AND (RI_MASTER.MANUFACTURER = :manufacturer)");
            }
        }
        
        if(!isNullorEmpty(partFamily)) {
            if(partFamily.contains("%") || partFamily.contains("_")) {
                sql.append(" AND (RI_MASTER.PART_FAMILY = :partFamily)");
            } else {
                sql.append(" AND (RI_MASTER.PART_FAMILY = :partFamily)");
            }
        }
        
        if(!isNullorEmpty(currentLevel)) {
            if(currentLevel.contains("%") || currentLevel.contains("_")) {
                sql.append(" AND (RI_SAMP_LEVEL.CURR_LEVEL = :currentLevel)");
            } else {
                sql.append(" AND (RI_SAMP_LEVEL.CURR_LEVEL = :currentLevel)");
            }
        }
        
        if(!isNullorEmpty(previous)) {
            if(previous.contains("%") || previous.contains("_")) {
                sql.append(" AND (RI_SAMP_LEVEL.PREV_LEVEL = :previous)");
            } else {
                sql.append(" AND (RI_SAMP_LEVEL.PREV_LEVEL = :previous)");
            }
        }
        
        if(!isNullorEmpty(revisedBy)) {
            if(revisedBy.contains("%") || revisedBy.contains("_")) {
                sql.append(" AND (RI_SAMP_LEVEL.CHANGE_ID = :revisedBy)");
            } else {
                sql.append(" AND (RI_SAMP_LEVEL.CHANGE_ID = :revisedBy)");
            }
        }
        
        if(!isNullorEmpty(changeSource)) {
            if(changeSource.contains("%") || changeSource.contains("_")) {
                sql.append(" AND (RI_SAMP_LEVEL.CHANGE_SOURCE = :changeSource)");
            } else {
                sql.append(" AND (RI_SAMP_LEVEL.CHANGE_SOURCE = :changeSource)");
            }
        }
        
        if(!isNullorEmpty(reasonChangedSampling)) {
            if(reasonChangedSampling.contains("%") || reasonChangedSampling.contains("_")) {
                sql.append(" AND (RI_SAMP_LEVEL.CHANGE_REASON = :reasonChangedSampling)");
            } else {
                sql.append(" AND (RI_SAMP_LEVEL.CHANGE_REASON = :reasonChangedSampling)");
            }
        }
        
        if(!isNullorEmpty(changeDirection)) {
            sql.append(" AND (RI_SAMP_LEVEL.CHANGE_DIRECTION = :changeDirection)");
        }
        
        if(!isNullorEmpty(recordUsedInSampling)) {
            sql.append(" AND (RI_SAMP_LEVEL.USE_AS_SAMP = :recordUsedInSampling)");
        }
        
        if(!isNull(lotsSkipped)) {
            sql.append(" AND (RI_MASTER.LOTS_SKIPPED = :lotsSkipped)");
        }
        
        if(!isNull(qualificationLots)) {
            sql.append(" AND (RI_MASTER.QUAL_LOTS_COMPL = :qualificationLots)");
        }
        
        if(!isNull(skipLots)) {
            sql.append(" AND (RI_MASTER.SKIP_FREQUENCY = :skipLots)");
        }
        
        if(!isNull(qualifyingLotsRequested)) {
            sql.append(" AND (RI_MASTER.QUAL_LOTS_REQ = :qualifyingLotsRequested)");
        }
        
        if(!isNull(overrideNumberOfDays)) {
            sql.append(" AND (RI_MASTER.OVERRIDE_DAYS = :overrideNumberOfDays)");
        }

//        sql.append(" AND (RI_MASTER.FIRST_DATE = :qualificationLots)");
//        sql.append(" AND (RI_MASTER.LAST_INSPECTION = :qualificationLots)");
//        sql.append(" AND (RI_MASTER.LAST_SKIP_DATE = :qualificationLots)");
        if(!isNullorEmpty(reasonChangedSkipLot)) {
            if(reasonChangedSkipLot.contains("%") || reasonChangedSkipLot.contains("_")) {
                sql.append(" AND (RI_MASTER.SKIP_CHNG_REASON = :reasonChangedSkipLot)");
            } else {
                sql.append(" AND (RI_MASTER.SKIP_CHNG_REASON = :reasonChangedSkipLot)");
            }
        }
        
        if(!isNullorEmpty(partCriticalityCode)) {
            if(partCriticalityCode.contains("%") || partCriticalityCode.contains("_")) {
                sql.append(" AND (G_ITEM_MASTER.PART_CRITICALITY_CODE = :partCriticalityCode)");
            } else {
                sql.append(" AND (G_ITEM_MASTER.PART_CRITICALITY_CODE = :partCriticalityCode)");
            }
        }
        
        if(!isNull(recordUsedInFirstReceiptChecking)) {
            sql.append(" AND (RI_MASTER.USE_AS_FIRST_RCPT = :recordUsedInFirstReceiptChecking)");
        }
        
        if(!isNull(recordUsedInSkipLotChecking)) {
            sql.append(" AND (RI_MASTER.USE_AS_SKIP_LOT = :recordUsedInSkipLotChecking)");
        }
        
        sql.append(" AND (RI_MASTER.R_STATUS = 'A')");
        sql.append(" ORDER BY RI_MASTER.PART_NUMBER,\n"
                + "         RI_MASTER.PART_REVISION,\n"
                + "         RI_MASTER.SUPPLIER,\n"
                + "         RI_MASTER.MANUFACTURER ASC ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.addEntity(RiMasterQueryResultRecordDTO.class);
        
        if(!isNullorEmpty(partNumber)) {
            query.setParameter("partNumber", partNumber);
        }
        
        if(!isNullorEmpty(partRevision)) {
            query.setParameter("partRevision", partRevision);
        }
        
        if(!isNullorEmpty(supplier)) {
            query.setParameter("supplier", supplier);
        }
        
        if(!isNullorEmpty(siteCode)) {
            query.setParameter("siteCode", siteCode);
        }
        
        if(!isNullorEmpty(manufacturer)) {
            query.setParameter("manufacturer", manufacturer);
        }
        
        if(!isNullorEmpty(partFamily)) {
            query.setParameter("partFamily", partFamily);
        }
        
        if(!isNullorEmpty(currentLevel)) {
            query.setParameter("currentLevel", currentLevel);
        }
        
        if(!isNullorEmpty(previous)) {
            query.setParameter("previous", previous);
        }
        
        if(!isNullorEmpty(revisedBy)) {
            query.setParameter("revisedBy", revisedBy);
        }
        
        if(!isNullorEmpty(changeSource)) {
            query.setParameter("changeSource", changeSource);
        }
        
        if(!isNullorEmpty(changeDirection)) {
            query.setParameter("changeDirection", changeDirection);
        }
        
        if(!isNullorEmpty(reasonChangedSampling)) {
            query.setParameter("reasonChangedSampling", reasonChangedSampling);
        }
        
        if(!isNullorEmpty(recordUsedInSampling)) {
            query.setParameter("recordUsedInSampling", recordUsedInSampling);
        }
        
        if(!isNull(lotsSkipped)) {
            query.setParameter("lotsSkipped", lotsSkipped);
        }
        
        if(!isNull(qualificationLots)) {
            query.setParameter("qualificationLots", qualificationLots);
        }
        
        if(!isNull(skipLots)) {
            query.setParameter("skipLots", skipLots);
        }
        
        if(!isNull(qualifyingLotsRequested)) {
            query.setParameter("qualifyingLotsRequested", qualifyingLotsRequested);
        }
        
        if(!isNull(overrideNumberOfDays)) {
            query.setParameter("overrideNumberOfDays", overrideNumberOfDays);
        }
        
        if(!isNullorEmpty(reasonChangedSkipLot)) {
            query.setParameter("reasonChangedSkipLot", reasonChangedSkipLot);
        }
        
        if(!isNullorEmpty(partCriticalityCode)) {
            query.setParameter("partCriticalityCode", partCriticalityCode);
        }
        
        if(!isNullorEmpty(recordUsedInSkipLotChecking)) {
            query.setParameter("recordUsedInSkipLotChecking", recordUsedInSkipLotChecking);
        }
        
        if(!isNullorEmpty(recordUsedInFirstReceiptChecking)) {
            query.setParameter("recordUsedInFirstReceiptChecking", recordUsedInFirstReceiptChecking);
        }
        
        if(!isNullorEmpty(businessUnit)) {
            query.setParameter("businessUnit", businessUnit);
        }
        
        List<RiMasterQueryResultRecordDTO> resultList = query.list();
        
        return resultList;
    }
    
}
