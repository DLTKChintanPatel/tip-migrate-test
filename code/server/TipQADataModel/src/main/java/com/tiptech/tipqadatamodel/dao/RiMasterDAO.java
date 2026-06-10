// LINT_TAG BCF510FB15AF4CF78479ABED3F1C3C7DFB593A6A9DE2058FA651850F036AF1B0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiFirstRcptHist;
import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.domain.RiSampLevel;
import com.tiptech.tipqadatamodel.domain.RiSampLevelHist;
import com.tiptech.tipqadatamodel.domain.RiSkipLotHist;
import com.tiptech.tipqadatamodel.dto.RIMasterRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiMasterQueryResultRecordDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import org.codehaus.plexus.util.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.*;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Paul
 */
@Repository(value = "RiMasterDAO")
public class RiMasterDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public RiMaster getRiMaster(Session session, RIMasterRequestDTO req) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiMaster> criteria = builder.createQuery(RiMaster.class);
        Root<RiMaster> root = criteria.from(RiMaster.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        if(!isNull(req.getBusinessUnit())) {
            predicates.add(builder.equal(root.get("businessUnit"), req.getBusinessUnit()));
        }
        if(!isNull(req.getPartNumber())) {
            predicates.add(builder.equal(root.get("partNumber"), req.getPartNumber()));
        }
        if(!isNull(req.getPartRevision())) {
            predicates.add(builder.equal(root.get("partRevision"), req.getPartRevision()));
        }
        if(!isNull(req.getSupplier())) {
            predicates.add(builder.equal(root.get("supplier"), req.getSupplier()));
        }
        if(!isNull(req.getSiteCode())) {
            predicates.add(builder.equal(root.get("siteCode"), req.getSiteCode()));
        }
        if(!isNull(req.getManufacturer())) {
            predicates.add(builder.equal(root.get("manufacturer"), req.getManufacturer()));
        }
        if(!isNull(req.getPartFamily())) {
            predicates.add(builder.equal(root.get("partFamily"), req.getPartFamily()));
        }
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<RiMaster> list = session.createQuery(criteria).getResultList();
        
        if(list.isEmpty()) {
            return null;
        }
        return list.get(0);
    }
    
    @Transactional
    public RiMaster getRiMasterForSkipLot(String partNumber, String supplier, String partRevision, String siteCode, String partFamily, String businessUnit, String activateSupplierBySitecode) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiMaster> criteria = builder.createQuery(RiMaster.class);
        Root<RiMaster> root = criteria.from(RiMaster.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("partNumber"), partNumber));
        predicates.add(builder.equal(root.get("partRevision"), partRevision));
        predicates.add(builder.equal(root.get("supplier"), supplier));
        predicates.add(builder.equal(root.get("partFamily"), partFamily));
        if("T".equals(activateSupplierBySitecode)) {
            predicates.add(builder.equal(root.get("siteCode"), siteCode));
        }
        predicates.add(builder.equal(root.get("RStatus"), "A"));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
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
    
    @Transactional
    public RiMaster saveRiMaster(RiMaster riMaster, String login) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return saveRiMaster(session, riMaster, login);
    }
    
    
    public RiMaster saveRiMaster(Session session, RiMaster riMaster, String login) throws Exception {
        boolean firstHist = false;
        boolean skipHist = false;
        Date now = dateUtils.getCurrentUTCDate();
        if(riMaster != null && riMaster.getRiMasterPk() == 0) {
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
                riMaster.setSkipDateMod(now);
                riMaster.setSkipWhoMod(login);
                skipHist = true;
            }
            // new record
            session.save(riMaster);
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
                long origSkipRev = orig.getSkipRev() == null ? 0L : orig.getSkipRev();
                riMaster.setSkipRev(origSkipRev + 1L);
                riMaster.setSkipDateMod(now);
                riMaster.setSkipWhoMod(login);
            }
            long pk = riMaster.getRiMasterPk();
            if(riMaster.getRiMasterPk() == orig.getRiMasterPk()){
                orig.setRiMasterPk(0);
            }
            
            if(orig != null) {
                session.evict(orig);
            } else {
                session.clear();
            }            
            riMaster.setRiMasterPk(pk);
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
            hist.setDateModified(riMaster.getSkipDateMod() != null ? riMaster.getSkipDateMod() : now);
            hist.setWhoModified(riMaster.getSkipWhoMod() != null ? riMaster.getSkipWhoMod() : login);
            session.save(hist);
        }
        return riMaster;
    }
    
    @Transactional
    public List<RiMasterQueryResultRecordDTO> getRiMasterQueryResultList(List<String> businessUnitList, String businessUnit, String partNumber, String partRevision, String supplier, String siteCode, String manufacturer, String partFamily, String partCriticalityCode, Date dateOfFirstReceipt,
            String currentLevel, String previous, String changeDirection, String revisedBy, String changeSource, String reasonChangedSampling, Long currentLevelRevision, Date dateRevised,
            Long lotsSkipped, Long qualificationLots, Long skipLots, String reasonChangedSkipLot, Long qualifyingLotsRequested, Long overrideNumberOfDays, Date dateLastInspected, Date dateLastSkipped, String discontinueSampling, String recordUsedInSampling, String recordUsedInFirstReceiptChecking, String recordUsedInSkipLotChecking, String rStatus) {
        boolean isSamplingFieldFilled = false;
        if(!isNullorEmpty(currentLevel) || !isNullorEmpty(previous) || !isNullorEmpty(changeDirection) || !isNullorEmpty(revisedBy) || !isNullorEmpty(changeSource) || !isNullorEmpty(reasonChangedSampling) || !isNull(currentLevelRevision) || !isNull(dateRevised) || !isNullorEmpty(discontinueSampling) || !isNullorEmpty(recordUsedInSampling)){
            isSamplingFieldFilled = true;
        }
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT DISTINCT RI_MASTER.PART_NUMBER,\n" +
                "RI_MASTER.PART_REVISION,\n" +
                "RI_MASTER.SUPPLIER,\n" +
                "RI_MASTER.MANUFACTURER,\n" +
                "RI_MASTER.USE_AS_SKIP_LOT,\n" +
                "RI_MASTER.LOTS_SKIPPED,\n" +
                "RI_MASTER.SKIP_FREQUENCY,\n" +
                "RI_MASTER.LAST_SKIP_DATE,\n" +
                "RI_MASTER.LAST_SKIP_SN,\n" +
                "RI_MASTER.LAST_INSPECTION,\n" +
                "RI_MASTER.OVERRIDE_DAYS,\n" +
                "RI_MASTER.QUAL_LOTS_REQ,\n" +
                "RI_MASTER.QUAL_LOTS_COMPL,\n" +
                "RI_MASTER.QUAL_DAYS,\n" +
                "RI_MASTER.USE_AS_FIRST_RCPT,\n" +
                "RI_MASTER.FIRST_DATE,\n" +
                "RI_MASTER.FORCE_F_ON_NEXT_R,\n" +
                "RI_MASTER.CHANGE_DATE,\n" +
                "RI_MASTER.R_STATUS,\n" +
                "RI_MASTER.BUSINESS_UNIT,\n" +
                "RI_MASTER.SKIP_WHO_MOD,\n" +
                "RI_MASTER.SKIP_DATE_MOD,\n" +
                "RI_MASTER.SKIP_REV,\n" +
                "RI_MASTER.FRST_RCPT_WHO_MOD,\n" +
                "RI_MASTER.FRST_RCPT_DATE_MOD,\n" +
                "RI_MASTER.FRST_RCPT_REV,\n" +
                "RI_MASTER.ALLOW_SKIP_LOT_TMPL,\n" +
                "RI_MASTER.SKIP_CHNG_REASON,\n" +
                "RI_MASTER.PART_FAMILY,\n" +
                "RI_MASTER.SITE_CODE,\n" +
                "RI_MASTER.RI_MASTER_PK,\n"
                + "         G_ITEM_MASTER.PART_CRITICALITY_CODE \n");
//        if(isSamplingFieldFilled){
//            sql.append("        , RI_SAMP_LEVEL.PLAN_CODE,\n"
//                    + "         RI_SAMP_LEVEL.CURR_LEVEL,\n"
//                    + "         RI_SAMP_LEVEL.PREV_LEVEL,\n"
//                    + "         RI_SAMP_LEVEL.CHANGE_DIRECTION,\n"
//                    + "         RI_SAMP_LEVEL.CHANGE_ID,\n"
//                    + "         RI_SAMP_LEVEL.CHANGE_DATE as CHANGE_DATE_SAMPLE,\n"
//                    + "         RI_SAMP_LEVEL.CHANGE_SOURCE,\n"
//                    + "         RI_SAMP_LEVEL.CHANGE_REASON,\n"
//                    + "         RI_SAMP_LEVEL.CURR_LVL_REV,\n"
//                    + "         RI_SAMP_LEVEL.USE_AS_SAMP,\n"
//                    + "         RI_SAMP_LEVEL.DISCONTINUE,\n"
//                    + "         RI_SAMP_LEVEL.CHANGE_EVENT\n");
//        }
        
        sql.append( "    FROM RI_MASTER RI_MASTER\n"
                + "         LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER\n"
                + "             ON     (RI_MASTER.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n"
                + "                AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList))\n");
        if(isSamplingFieldFilled){
            sql.append(" LEFT JOIN RI_SAMP_LEVEL RI_SAMP_LEVEL\n"
                + " ON (RI_MASTER.RI_MASTER_PK = RI_SAMP_LEVEL.RI_MASTER_PK)\n"
                + " AND (RI_MASTER.BUSINESS_UNIT = RI_SAMP_LEVEL.BUSINESS_UNIT)\n");
        }

        sql.append("   WHERE (RI_MASTER.BUSINESS_UNIT = :businessUnit)");
        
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
                sql.append(" AND (RI_MASTER.SUPPLIER like :supplier)");
            } else {
                sql.append(" AND (RI_MASTER.SUPPLIER = :supplier)");
            }
        }
        
        if(!isNullorEmpty(siteCode)) {
            if(siteCode.contains("%") || siteCode.contains("_")) {
                sql.append(" AND (RI_MASTER.SITE_CODE like :siteCode)");
            } else {
                sql.append(" AND (RI_MASTER.SITE_CODE = :siteCode)");
            }
        }
        
        if(!isNullorEmpty(manufacturer)) {
            if(manufacturer.contains("%") || manufacturer.contains("_")) {
                sql.append(" AND (RI_MASTER.MANUFACTURER like :manufacturer)");
            } else {
                sql.append(" AND (RI_MASTER.MANUFACTURER = :manufacturer)");
            }
        }
        
        if(!isNullorEmpty(partFamily)) {
            if(partFamily.contains("%") || partFamily.contains("_")) {
                sql.append(" AND (RI_MASTER.PART_FAMILY like :partFamily)");
            } else {
                sql.append(" AND (RI_MASTER.PART_FAMILY = :partFamily)");
            }
        }
        
        if(isSamplingFieldFilled){
            if(!isNullorEmpty(currentLevel)) {
                if(currentLevel.contains("%") || currentLevel.contains("_")) {
                    sql.append(" AND (RI_SAMP_LEVEL.CURR_LEVEL like :currentLevel)");
                } else {
                    sql.append(" AND (RI_SAMP_LEVEL.CURR_LEVEL = :currentLevel)");
                }
            }

            if(!isNullorEmpty(previous)) {
                if(previous.contains("%") || previous.contains("_")) {
                    sql.append(" AND (RI_SAMP_LEVEL.PREV_LEVEL like :previous)");
                } else {
                    sql.append(" AND (RI_SAMP_LEVEL.PREV_LEVEL = :previous)");
                }
            }

            if(!isNullorEmpty(revisedBy)) {
                if(revisedBy.contains("%") || revisedBy.contains("_")) {
                    sql.append(" AND (RI_SAMP_LEVEL.CHANGE_ID like :revisedBy)");
                } else {
                    sql.append(" AND (RI_SAMP_LEVEL.CHANGE_ID = :revisedBy)");
                }
            }

            if(!isNullorEmpty(changeSource)) {
                sql.append(" AND (RI_SAMP_LEVEL.CHANGE_SOURCE = :changeSource)");
            }

            if(!isNullorEmpty(reasonChangedSampling)) {
                if(reasonChangedSampling.contains("%") || reasonChangedSampling.contains("_")) {
                    sql.append(" AND (RI_SAMP_LEVEL.CHANGE_REASON like :reasonChangedSampling)");
                } else {
                    sql.append(" AND (RI_SAMP_LEVEL.CHANGE_REASON = :reasonChangedSampling)");
                }
            }
            
            if(currentLevelRevision != null) {
                sql.append(" AND (RI_SAMP_LEVEL.CURR_LVL_REV = :currentLevelRevision)");
            }

            if(!isNullorEmpty(changeDirection)) {
                sql.append(" AND (RI_SAMP_LEVEL.CHANGE_DIRECTION = :changeDirection)");
            }

            if(!isNullorEmpty(recordUsedInSampling)) {
                sql.append(" AND (RI_SAMP_LEVEL.USE_AS_SAMP = :recordUsedInSampling)");
            }
            
            if( dateRevised != null){
                sql.append(" AND (RI_SAMP_LEVEL.CHANGE_DATE >= :dateRevisedFrom)\n" );
                sql.append(" AND (RI_SAMP_LEVEL.CHANGE_DATE < :dateRevisedTo)\n" );
            }
            
            if(!isNullorEmpty(discontinueSampling)){
                sql.append(" AND (RI_SAMP_LEVEL.DISCONTINUE = :discontinueSampling)");
            }
            
        }

        
        if(!isNull(lotsSkipped)) {
            sql.append(" AND (RI_MASTER.LOTS_SKIPPED = :lotsSkipped)");
        }
        
        if( dateOfFirstReceipt != null){
            sql.append("         AND (RI_MASTER.FIRST_DATE >= :dateOfFirstReceiptFrom)\n" );
            sql.append("         AND (RI_MASTER.FIRST_DATE < :dateOfFirstReceiptTo)\n" );
        }
        
        if( dateLastInspected != null){
            sql.append("         AND (RI_MASTER.LAST_INSPECTION >= :dateLastInspectedFrom)\n" );
            sql.append("         AND (RI_MASTER.LAST_INSPECTION < :dateLastInspectedTo)\n" );
        }
                
        if( dateLastSkipped != null){
            sql.append("         AND (RI_MASTER.LAST_SKIP_DATE >= :dateLastSkippedFrom)\n" );
            sql.append("         AND (RI_MASTER.LAST_SKIP_DATE < :dateLastSkippedTo)\n" );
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
                sql.append(" AND (RI_MASTER.SKIP_CHNG_REASON like :reasonChangedSkipLot)");
            } else {
                sql.append(" AND (RI_MASTER.SKIP_CHNG_REASON = :reasonChangedSkipLot)");
            }
        }
        
        if(!isNullorEmpty(partCriticalityCode)) {
            if(partCriticalityCode.contains("%") || partCriticalityCode.contains("_")) {
                sql.append(" AND (G_ITEM_MASTER.PART_CRITICALITY_CODE like :partCriticalityCode)");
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
        
        sql.append(" AND (RI_MASTER.R_STATUS = :rStatus)");
        sql.append(" ORDER BY RI_MASTER.PART_NUMBER,\n"
                + "         RI_MASTER.PART_REVISION,\n"
                + "         RI_MASTER.SUPPLIER,\n"
                + "         RI_MASTER.MANUFACTURER ASC ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        if(!isNullorEmpty(rStatus)) {
            query.setParameter("rStatus", rStatus);
        }
                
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
        
        if(isSamplingFieldFilled){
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
            
            if(!isNullorEmpty(discontinueSampling)) {
                query.setParameter("discontinueSampling", discontinueSampling);
            }
            
            if(currentLevelRevision != null) {
                query.setParameter("currentLevelRevision", currentLevelRevision);
            }
            
            if(dateRevised != null){
                dateRevised = DateUtils.truncate(dateRevised);
                query.setParameter( "dateRevisedFrom", dateRevised);
                query.setParameter( "dateRevisedTo", dateUtils.addDay(dateRevised, 1));
            }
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
        
        if(dateOfFirstReceipt != null){
            dateOfFirstReceipt = DateUtils.truncate(dateOfFirstReceipt);
            query.setParameter( "dateOfFirstReceiptFrom", dateOfFirstReceipt);
            query.setParameter( "dateOfFirstReceiptTo", dateUtils.addDay(dateOfFirstReceipt, 1));
        }
        
        if(dateLastInspected != null){
            dateLastInspected = DateUtils.truncate(dateLastInspected);
            query.setParameter( "dateLastInspectedFrom", dateLastInspected);
            query.setParameter( "dateLastInspectedTo", dateUtils.addDay(dateLastInspected, 1));
        }
                
        if(dateLastSkipped != null){
            dateLastSkipped = DateUtils.truncate(dateLastSkipped);
            query.setParameter( "dateLastSkippedFrom", dateLastSkipped);
            query.setParameter( "dateLastSkippedTo", dateUtils.addDay(dateLastSkipped, 1));
        }
        
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("businessUnit", businessUnit);
        
        List<Object[]> resultList =  query.list();
        
        List<RiMasterQueryResultRecordDTO> recordList =  new ArrayList<>();
        for(Object[] element: resultList){
            RiMasterQueryResultRecordDTO record = new RiMasterQueryResultRecordDTO(element, isSamplingFieldFilled);
            recordList.add(record);
        }

        for(RiMasterQueryResultRecordDTO record: recordList){
            try {
                // Get the max revision from RI_SKIP_LOT_HIST for this record
                Long skipLotHistRevision = getMaxSkipLotHistRevision(
                        record.getPartNumber(),
                        record.getPartRevision(),
                        record.getSupplier(),
                        record.getManufacturer(),
                        businessUnit,
                        record.getSiteCode()
                );
                record.setSkipRev(skipLotHistRevision);
            } catch (Exception e) {
                record.setSkipRev(0L);
            }
        }
        return recordList;
    }

    @Transactional
    public Long getMaxSkipLotHistRevision(String partNumber, String partRevision,
                                          String supplier, String manufacturer,
                                          String businessUnit, String siteCode) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Long> criteriaQuery = builder.createQuery(Long.class);
        Root<RiSkipLotHist> root = criteriaQuery.from(RiSkipLotHist.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("partNumber"), partNumber));

        // Handle null part revision
        if (partRevision != null && !partRevision.trim().isEmpty()) {
            predicates.add(builder.equal(root.get("partRevision"), partRevision));
        } else {
            predicates.add(builder.or(
                    builder.isNull(root.get("partRevision")),
                    builder.equal(root.get("partRevision"), "")
            ));
        }

        predicates.add(builder.equal(root.get("supplier"), supplier));

        // Handle null manufacturer
        if (manufacturer != null && !manufacturer.trim().isEmpty()) {
            predicates.add(builder.equal(root.get("manufacturer"), manufacturer));
        } else {
            predicates.add(builder.or(
                    builder.isNull(root.get("manufacturer")),
                    builder.equal(root.get("manufacturer"), "")
            ));
        }

        // Handle null site code
        if (siteCode != null && !siteCode.trim().isEmpty()) {
            predicates.add(builder.equal(root.get("siteCode"), siteCode));
        } else {
            predicates.add(builder.or(
                    builder.isNull(root.get("siteCode")),
                    builder.equal(root.get("siteCode"), "")
            ));
        }

        criteriaQuery.select(builder.max(root.get("revision")))
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        Long maxRevision = session.createQuery(criteriaQuery).uniqueResult();
        return maxRevision != null ? maxRevision : 0L;
    }
    
    @Transactional
    public List<RiSampLevel> getRiSampleLevelListForRiMaster(long riMasterPk, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT RI_SAMP_LEVEL.*,\n" +
                    "       (SELECT SAMPLE_TYPE\n" +
                    "          FROM G_AUTO_LEVEL\n" +
                    "         WHERE     G_AUTO_LEVEL.Business_Unit = RI_SAMP_LEVEL.Business_Unit\n" +
                    "               AND G_AUTO_LEVEL.AUTO_LEVEL = RI_SAMP_LEVEL.CURR_LEVEL)\n" +
                    "           AS RI_SAMPLE_TYPE\n" +
                    "  FROM RI_SAMP_LEVEL\n" +
                    " WHERE RI_MASTER_PK = :riMasterPk AND BUSINESS_UNIT = :businessUnit AND RI_SAMP_LEVEL.R_STATUS = 'A'");
        

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("riMasterPk", riMasterPk);
        query.setParameter("businessUnit", businessUnit);
        
        query.addEntity(RiSampLevel.class);
        List<RiSampLevel> resultList =  query.list();
        
//        List<RiMasterQueryResultRecordDTO> recordList =  new ArrayList<>();
//        for(Object[] element: resultList){
//            RiMasterQueryResultRecordDTO record = new RiMasterQueryResultRecordDTO(element);
//            recordList.add(record);
//        }
        
        return resultList;
    }
    
    @Transactional
    public List<RiFirstRcptHist> getRiFirstRcptHistList(String partNumber, String partRevision, String supplier, String siteCode, String manufacturer, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiFirstRcptHist> criteria = builder.createQuery(RiFirstRcptHist.class);
        Root<RiFirstRcptHist> root = criteria.from(RiFirstRcptHist.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("partNumber"), partNumber),
                builder.equal(root.get("partRevision"), partRevision),
                builder.equal(root.get("supplier"), supplier),
                builder.equal(root.get("siteCode"), siteCode),
                builder.equal(root.get("manufacturer"), manufacturer)
        );
        List<RiFirstRcptHist> response = session.createQuery(criteria).getResultList();
        return response;
    }
    
    @Transactional
    public List<RiSkipLotHist> getRiSkipLotHistList(String partNumber, String partRevision, String supplier, String siteCode, String manufacturer, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSkipLotHist> criteria = builder.createQuery(RiSkipLotHist.class);
        Root<RiSkipLotHist> root = criteria.from(RiSkipLotHist.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("partNumber"), partNumber),
                builder.equal(root.get("partRevision"), partRevision),
                builder.equal(root.get("supplier"), supplier),
                builder.equal(root.get("siteCode"), siteCode),
                builder.equal(root.get("manufacturer"), manufacturer)
        );
        List<RiSkipLotHist> response = session.createQuery(criteria).getResultList();
        return response;
    }
    
    @Transactional
    public List<RiSampLevelHist> getRiSampLevelHistList(long riMasterPk, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "riMasterPk", riMasterPk, "riSampLevelHistId"));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit, "riSampLevelHistId"));
        List<RiSampLevelHist> response = queryList(RiSampLevelHist.class, conditions, session);
        return response;
    }
    
    @Transactional
    public RiMaster getRiMasterRecord(String partNumber, String supplier, String partRevision, String siteCode, String manufacturer, String partFamily, String businessUnit){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT RI_MASTER.* \n");
        sql.append( " FROM RI_MASTER WHERE 1 = 1 AND \n" );
        if(!isNullorEmpty(partNumber)){
            sql.append(" ((PART_NUMBER = :partNumber) or ");
        }
        else{
            sql.append(" ( ");
        }
        sql.append(" (PART_NUMBER is null)  or  (PART_NUMBER = '')) AND ");

        if(!isNullorEmpty(supplier)){
            sql.append(" ( (SUPPLIER = :supplier) or ");
        }
        else{
            sql.append(" ( ");
        }
        sql.append(" (SUPPLIER is null)  or  (SUPPLIER = '')) AND ");

        if (!isNullorEmpty(partRevision)) {
            sql.append(" PART_REVISION = :partRevision AND ");
        } else {
            sql.append(" (PART_REVISION IS NULL  OR  PART_REVISION = '') AND ");
        }
        
        if(!isNullorEmpty(partFamily)){
            sql.append(" ((PART_FAMILY = :partFamily) or ");
        }
        else{
            sql.append(" ( ");
        }
        sql.append(" (PART_FAMILY is null)  or  (PART_FAMILY = '')) AND ");
        
        if(!isNullorEmpty(siteCode)){
            sql.append(" ((SITE_CODE = :siteCode) or ");
        }
        else{
            sql.append("( ");
        }
        sql.append(" (SITE_CODE is null)  or  (SITE_CODE = '')) AND");
        
        if(!isNullorEmpty(manufacturer)){
            sql.append(" ((MANUFACTURER = :manufacturer) or ");
        }
        else{
            sql.append("( ");
        }
        sql.append(" (MANUFACTURER is null)  or  (MANUFACTURER = '')) AND");
        
        
        sql.append("  BUSINESS_UNIT = :businessUnit  \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
         if ( !isNullorEmpty( supplier ) ) {
            query.setParameter( "supplier", supplier );
        }
        if ( !isNullorEmpty( partNumber ) ) {
            query.setParameter( "partNumber", partNumber);
        }
        if ( !isNullorEmpty( partRevision ) ) {
            query.setParameter( "partRevision", partRevision );
        }
        if ( !isNullorEmpty( partFamily ) ) {
            query.setParameter( "partFamily", partFamily );
        }
        if ( !isNullorEmpty( siteCode) ) {
            query.setParameter( "siteCode", siteCode );
        }
        if ( !isNullorEmpty( manufacturer) ) {
            query.setParameter( "manufacturer", manufacturer );
        }
        query.addEntity(RiMaster.class);
        //Execute query and get response:
        RiMaster riMasterRecord = (RiMaster) query.uniqueResult();
        
        return riMasterRecord;
    }
       
    @Transactional
    public boolean saveUpdateDeleteRiMaster(RiMaster riMaster, RiFirstRcptHist riFirstRcptHist, RiSkipLotHist riSkipLotHist, boolean isNew) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            if(isNew) {
                session.save(riMaster);
            } else {
                session.update(riMaster);
            }
            
            if(riMaster.getRStatus().equals("A")){
                if(!isNull(riFirstRcptHist)){
                    session.save(riFirstRcptHist);
                }
                if(!isNull(riSkipLotHist)){
                    session.save(riSkipLotHist);
                }
            }
            session.flush();
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }
    
    @Transactional
    public boolean saveUpdateRiSmapleLevel(List<RiSampLevel> riSampLevelList, long riMasterPk) throws Exception {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            List<RiSampLevel> newRiSampLevelList = new ArrayList<>();
            for(RiSampLevel riSampLevel: riSampLevelList){
                RiSampLevel existRiSampLevel = getRiSampLevelRecord(riSampLevel.getPlanCode(), riMasterPk, riSampLevel.getBusinessUnit());
                if(!isNull(existRiSampLevel)) {
                    if(riSampLevel.getRiMasterPk() == 0) {
                        if("I".equals(existRiSampLevel.getrStatus())) {
                            Long currLvlRev = existRiSampLevel.getCurrLvlRev();
                            org.springframework.beans.BeanUtils.copyProperties(riSampLevel, existRiSampLevel);
                            riSampLevel = existRiSampLevel;
                            riSampLevel.setRiMasterPk(riMasterPk);
                            riSampLevel.setCurrLvlRev(currLvlRev);
                        } else {
                            return false;
                        }
                    } else {
                        Long currLvlRev = existRiSampLevel.getCurrLvlRev();
                        org.springframework.beans.BeanUtils.copyProperties(riSampLevel, existRiSampLevel);
                        riSampLevel = existRiSampLevel;
                        riSampLevel.setRiMasterPk(riMasterPk);
                        riSampLevel.setCurrLvlRev(currLvlRev);
                    }
                }
                newRiSampLevelList.add(riSampLevel);
            }
            for(RiSampLevel riSampLevel: newRiSampLevelList){
                RiSampLevelHist riSampleLevelHist =  new RiSampLevelHist();
                if(riSampLevel.getRiMasterPk() == 0){
                    riSampLevel.setRiMasterPk(riMasterPk);
                    riSampLevel.setCurrLvlRev(Long.valueOf(1));
                    riSampLevel.setChangeDate(dateUtils.getCurrentUTCDate());
                    riSampLevel.setChangeEvent(dateUtils.getCurrentUTCDate());
                    session.save(riSampLevel);
                }
                else{
                    riSampLevel.setCurrLvlRev(riSampLevel.getCurrLvlRev()+1);
                    riSampLevel.setChangeDate(dateUtils.getCurrentUTCDate());
                    session.update(riSampLevel);
                }
                org.springframework.beans.BeanUtils.copyProperties(riSampLevel, riSampleLevelHist);
                session.save(riSampleLevelHist);
                
            }

            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }
    
    @Transactional
    public RiSampLevel getRiSampLevelRecord(String planCode, long riMasterPk, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit, "riSampLevelId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "riMasterPk", riMasterPk, "riSampLevelId"));
        conditions.add(new QueryCondition(ConditionType.EQ, "planCode", planCode, "riSampLevelId"));

        RiSampLevel riSampLevel = querySingle(session, RiSampLevel.class, conditions);
        return riSampLevel;
    }
    
    @Transactional
    public RiFirstRcptHist getMaxRevRiFirstRcptHist(String partNumber, String partRevision, String supplier, String manufacturer, String businessUnit, String siteCode) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiFirstRcptHist> criteriaQuery = builder.createQuery(RiFirstRcptHist.class);
        Subquery<Long> subquery = criteriaQuery.subquery(Long.class);
        Root<RiFirstRcptHist> root = criteriaQuery.from(RiFirstRcptHist.class);
        Root<RiFirstRcptHist> subRoot = subquery.from(RiFirstRcptHist.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(subRoot.get("partNumber"), partNumber));
        predicates.add(builder.equal(subRoot.get("partRevision"), partRevision));
        predicates.add(builder.equal(subRoot.get("supplier"), supplier));
        predicates.add(builder.equal(subRoot.get("manufacturer"), manufacturer));
        predicates.add(builder.equal(subRoot.get("siteCode"), siteCode));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("partNumber"), partNumber));
        predicates.add(builder.equal(root.get("partRevision"), partRevision));
        predicates.add(builder.equal(root.get("supplier"), supplier));
        predicates.add(builder.equal(root.get("manufacturer"), manufacturer));
        predicates.add(builder.equal(root.get("siteCode"), siteCode));
        predicates.add(builder.equal(root.get("revision"), subquery));

        criteriaQuery.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        RiFirstRcptHist riFirstReceiptHist = session.createQuery(criteriaQuery).uniqueResult();
        if(!isNull(riFirstReceiptHist)) {
            session.evict(riFirstReceiptHist);   //Detach object from hibernate so further updateRelation will not persist in database
        }
        return riFirstReceiptHist;
    }
    
    @Transactional
    public RiSkipLotHist getMaxRevRiSkipLotHist(String partNumber, String partRevision, String supplier, String manufacturer, String businessUnit, String siteCode) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSkipLotHist> criteriaQuery = builder.createQuery(RiSkipLotHist.class);
        Subquery<Long> subquery = criteriaQuery.subquery(Long.class);
        Root<RiSkipLotHist> root = criteriaQuery.from(RiSkipLotHist.class);
        Root<RiSkipLotHist> subRoot = subquery.from(RiSkipLotHist.class);
        List<Predicate> predicates = new ArrayList<>();

        predicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(subRoot.get("partNumber"), partNumber));
        predicates.add(builder.equal(subRoot.get("partRevision"), partRevision));
        predicates.add(builder.equal(subRoot.get("supplier"), supplier));
        predicates.add(builder.equal(subRoot.get("manufacturer"), manufacturer));
        predicates.add(builder.equal(subRoot.get("siteCode"), siteCode));
        subquery.select(builder.max(subRoot.get("revision"))).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<Predicate> mainQueryPredicates = new ArrayList<>();
        mainQueryPredicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        mainQueryPredicates.add(builder.equal(root.get("partNumber"), partNumber));
        mainQueryPredicates.add(builder.equal(root.get("partRevision"), partRevision));
        mainQueryPredicates.add(builder.equal(root.get("supplier"), supplier));
        mainQueryPredicates.add(builder.equal(root.get("manufacturer"), manufacturer));
        mainQueryPredicates.add(builder.equal(root.get("siteCode"), siteCode));
        mainQueryPredicates.add(builder.equal(root.get("revision"), subquery));

        criteriaQuery.select(root).where(builder.and(mainQueryPredicates.toArray(new Predicate[mainQueryPredicates.size()])));
        RiSkipLotHist riSkipLotHist = session.createQuery(criteriaQuery).uniqueResult();
        if(!isNull(riSkipLotHist)) {
           session.evict(riSkipLotHist); //Detach object from hibernate so further updateRelation will not persist in database
        }
        return riSkipLotHist;
    }

    @Transactional
    public List<RiSampLevel> getRiSampLevelList(Session session, RIMasterRequestDTO req) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSampLevel> criteriaQuery = builder.createQuery(RiSampLevel.class);
        Root<RiSampLevel> sampLevelRoot = criteriaQuery.from(RiSampLevel.class);
        Root<RiMaster> masterRoot = criteriaQuery.from(RiMaster.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(masterRoot.get(EnumTypes.FIELD_NAME.PART_NUMBER.getValue()), req.getPartNumber()));
        predicates.add(builder.equal(masterRoot.get(EnumTypes.FIELD_NAME.SUPPLIER.getValue()), req.getSupplier()));
        predicates.add(builder.equal(masterRoot.get(EnumTypes.FIELD_NAME.SITE_CODE.getValue()), req.getSiteCode()));
        predicates.add(builder.equal(masterRoot.get(EnumTypes.FIELD_NAME.MANUFACTURER.getValue()), req.getManufacturer()));
        predicates.add(builder.equal(masterRoot.get(EnumTypes.FIELD_NAME.PART_FAMILY.getValue()), req.getPartFamily()));
        predicates.add(builder.equal(masterRoot.get(EnumTypes.FIELD_NAME.BUSINESS_UNIT.getValue()), req.getBusinessUnit()));
        predicates.add(builder.equal(masterRoot.get("riMasterPk"), sampLevelRoot.get("riSampLevelId").get("riMasterPk")));

        criteriaQuery.multiselect(sampLevelRoot, masterRoot.get(EnumTypes.FIELD_NAME.PART_REVISION.getValue()))
                .where(builder.and(predicates.toArray(Predicate[]::new)));

        return session.createQuery(criteriaQuery).getResultList();
    }
}
