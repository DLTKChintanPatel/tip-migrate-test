// LINT_TAG 2C906DEAF2444A0AC2D03AC7520FD4F72B753DF19DFF4FF38CD46B023ECCFF26
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtIntervalResult;
import com.tiptech.tipqadatamodel.domain.GtLocation;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtMasterHist;
import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.domain.GtStatus;
import com.tiptech.tipqadatamodel.domain.GtToolCriticality;
import com.tiptech.tipqadatamodel.domain.GtToolUse;
import com.tiptech.tipqadatamodel.domain.GtTstStation;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.SnTransHistTools;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.*;

import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "ToolDAO")
@Transactional
public class ToolDAO extends BaseDAO {
    
//    @Autowired
//    private BusinessUnitDAO businessUnitDAO;
    
    final static Logger logger = LogManager.getLogger(ToolDAO.class);
    
    public GtMaster getToolNumber(String toolNumber, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNumber));
        GtMaster gtMaster = querySingle(GtMaster.class, conditions);
        return gtMaster;        
    }
    
    public GtStatus getToolStatus(String gtStatusCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "gtStatusCode", gtStatusCode));
        GtStatus gtStatus = querySingle(GtStatus.class, conditions);
        return gtStatus;  
    }
    
    public GtType getGtType(String gtype, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "gtype", gtype));
        GtType gtType = querySingle(GtType.class, conditions);
        return gtType; 
    }
    
    public GtType getGtType(String gtype, String stockRoom, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "gtype", gtype));
        conditions.add(new QueryCondition(ConditionType.EQ, "defaultStockRoom", stockRoom));
        GtType gtType = querySingle(GtType.class, conditions);
        return gtType; 
    }

    public List<GtType> getGtTypeList(String gtype, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "gtype", gtype));

        return queryList(GtType.class, conditions);
    }
    
    public GtMaster getGtMaster(String toolNum, String businessUnit, String toolType, String stockRoom) {
        Session session = sessionFactory.getCurrentSession();
        return getGtMaster(session, toolNum, businessUnit, toolType, stockRoom);
    }

    public GtMaster getGtMaster(Session session, String toolNum, String businessUnit, String toolType, String stockRoom) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        if (!isNull(toolType)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "gtype", toolType));
        }
        if (!isNull(stockRoom)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "stockRoom", stockRoom));
        }
        GtMaster gtMaster = querySingle(session, GtMaster.class, conditions);
        return gtMaster;
    }

    public List<GtMaster> getTestStationTools(String testStation, String businessUnit, String toolType, String stockRoom) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT GT_MASTER.* \n");
        sql.append("FROM GT_MASTER \n");
        sql.append("WHERE TOOL_NUM IN (SELECT SUB_TOOL_NUM FROM GT_TST_STATION WHERE BUSINESS_UNIT = :bu AND TOOL_NUM = :testStation) \n");
        sql.append("AND BUSINESS_UNIT = :bu \n");
        sql.append("AND STOCK_ROOM = :stockRoom \n");
        sql.append("AND GTYPE = :toolType \n");
        sql.append("AND R_STATUS = 'A' \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(GtMaster.class);
        query.setParameter("testStation", testStation);
        query.setParameter("toolType", toolType);
        query.setParameter("stockRoom", stockRoom);
        query.setParameter("bu", businessUnit);

        List<GtMaster> resList = query.list();
        if (resList == null) {
            resList = new ArrayList<>();
        }
        return resList;
    }

    public GtPreventMaintenance getGtPM(String toolNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getGtPM(session, toolNum, businessUnit);
    }
                
    public GtPreventMaintenance getGtPM(Session session, String toolNum, String businessUnit) {
        String PMTYPE = "Uses";
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "pmType", PMTYPE));
        GtPreventMaintenance gtPreventMaintenance = querySingle(session, GtPreventMaintenance.class, conditions);
        return gtPreventMaintenance;
    }

    public void saveToolUsage(SnTransHistTools snTransHistTools) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.save(snTransHistTools);
            tx.commit();
            session.close();
            
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public void saveGtMasterUsage(GtMasterUsage gtMasterUsage) throws  Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            saveGtMasterUsage(session, gtMasterUsage);
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public void saveGtMasterUsage(Session session, GtMasterUsage gtMasterUsage) throws Exception {
        ZNextId zNextId = null;
        if (gtMasterUsage.getGtUsageSn()== 0) {
            zNextId = getNext("GT_MASTER_USAGE", gtMasterUsage.getBusinessUnit(), "GT_USAGE_SN");
            gtMasterUsage.setGtUsageSn(zNextId.getNextId());
        }

        session.saveOrUpdate(gtMasterUsage);
       
    }

    public void saveGtMaserUsageList(List<GtMasterUsage> gtMasterUsageList) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            for (GtMasterUsage gtMasterUsage : gtMasterUsageList) {
                saveGtMasterUsage(session, gtMasterUsage);
            }
            tx.commit();
            session.close();

        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
    
    public void saveGtMaster(GtMaster gtMaster) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            saveGtMaster(session, gtMaster);
            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
    }

    public void saveGtMaster(Session session, GtMaster gtMaster) throws Exception {
        GtMasterHist gtMasterHist = new GtMasterHist();
        BeanUtils.copyProperties(gtMasterHist, gtMaster);
        session.saveOrUpdate(gtMaster);
        session.save(gtMasterHist);
    }
    
    public void saveGtPM(GtPreventMaintenance gtPM) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gtPM);
            tx.commit();
            session.close();
            
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }      
    }
    
    //mob 10/31/2016 #32049
    public void saveGtToolUse(GtToolUse toolUse) throws Exception {
        ZNextId zNextId = null;
        
        if (toolUse.getToolUseSn() == 0) {
            zNextId = getNext("GT_TOOL_USE", toolUse.getBusinessUnit(), "TOOL_USE_SN");
            toolUse.setToolUseSn(zNextId.getNextId());
        }         

        if (toolUse.getToolUseGroup() == 0) {
            zNextId = getNext("GT_TOOL_USE", toolUse.getBusinessUnit(), "TOOL_USE_GROUP");
            toolUse.setToolUseGroup(zNextId.getNextId());
        }         

        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(toolUse);
            tx.commit();
            session.close();
            
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        
    } 
    
//    //Dynamically creates the object for a given class, populates, and returns
//    public <T> T getGtObject(Class<T> classType, String toolNum, String toolType, String businessUnit) throws InstantiationException, IllegalAccessException {
//	Session session = sessionFactory.getCurrentSession();
//	Criteria cr = session.createCriteria(classType);
//	cr.add(Restrictions.eq("businessUnit", businessUnit));
//	cr.add(Restrictions.eq("toolNum", toolNum));
//	cr.add(Restrictions.eq("gtype", toolType));
//        cr.add(Restrictions.eq("toolNumStatus", "O"));
//	T gtObj = (T) cr.uniqueResult();
//	return gtObj;
//    }
    
    //Dynamically creates the object for a given class, populates, and returns
    public <T> T getGtUseObject(Class<T> classType, String toolNum, String toolType, String businessUnit) throws InstantiationException, IllegalAccessException {
        String snFieldName = null;
        
        T gtObj = null;
        switch (classType.getSimpleName()) {
            case "GtToolUse": 
                snFieldName = "toolUseSn";
                break;
            case "GtVendUse": 
                snFieldName = "vendUseSn";
                break;
            case "GtTransUse": 
                snFieldName = "transUseSn";
                break;
            case "GtCustTrans": 
                snFieldName = "custUseSn";
                break;
            default:
                break;
        }
        if (!StringHelper.isNullorEmpty(snFieldName)) {           
            Session session = sessionFactory.getCurrentSession();

            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<T> criteria = builder.createQuery(classType);
            Root<T> mainQueryRoot = criteria.from(classType);

            Subquery<Integer> subquery = criteria.subquery(Integer.class);
            Root<T> subQueryRoot = subquery.from(classType);

            List<Predicate> subPredicates = new ArrayList<>();
            subPredicates.add(builder.equal(subQueryRoot.get("businessUnit"), businessUnit));
            subPredicates.add(builder.equal(subQueryRoot.get("toolNum"), toolNum));
            subPredicates.add(builder.equal(subQueryRoot.get("gtype"), toolType));
            subquery.select(builder.max(subQueryRoot.get(snFieldName))).where(builder.and(subPredicates.toArray(new Predicate[subPredicates.size()])));

            List<Predicate> predicates = new ArrayList<>();
            predicates.add(builder.equal(mainQueryRoot.get("businessUnit"), businessUnit));
            predicates.add(builder.equal(mainQueryRoot.get("toolNum"), toolNum));
            predicates.add(builder.equal(mainQueryRoot.get("gtype"), toolType));
            predicates.add(builder.equal(mainQueryRoot.get(snFieldName), subquery));
            criteria.select(mainQueryRoot).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

            gtObj = (T) session.createQuery(criteria).getSingleResult();
        }
	return gtObj;
    }
    
    public List<GtTstStation> getGtTstStations(String toolNum, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        List<GtTstStation> gtTstStations = queryList(GtTstStation.class, conditions);
        return gtTstStations;     
    }
    
    public GtTstStation getGtTstStationRec(String subToolNum, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "subToolNum", subToolNum));
        GtTstStation gtTstStations = querySingle(GtTstStation.class, conditions);
        return gtTstStations;     
    }

    public Boolean getPreventTransCheckOut(String toolNum, String toolType, String stockRoom, String businessUnit) {

        StringBuilder sql = new StringBuilder(512);
        sql.append("select count(*) ");
        sql.append("from GT_STATUS, GT_MASTER ");
        sql.append("where GT_STATUS.GT_STATUS_CODE = GT_MASTER.GT_STATUS_CODE ");
        sql.append("  and GT_MASTER.TOOL_NUM = :TOOL_NUM ");
        sql.append("  and GT_MASTER.GTYPE = :GTYPE ");
        sql.append("  and GT_MASTER.STOCK_ROOM = :STOCK_ROOM ");
        sql.append("  and GT_MASTER.BUSINESS_UNIT =:BU ");
        sql.append("  and GT_MASTER.BUSINESS_UNIT =  GT_STATUS.BUSINESS_UNIT ");
        sql.append("  and GT_STATUS.PREVENT_TRANS_CHK_OUT = 'T' ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery  query = session.createNativeQuery(sql.toString());
        query.setParameter("TOOL_NUM", toolNum);
        query.setParameter("GTYPE", toolType);
        query.setParameter("STOCK_ROOM", stockRoom);
        query.setParameter("BU", businessUnit);
//        BigDecimal count = (BigDecimal) query.uniqueResult();
        long result = ((Number) query.uniqueResult()).longValue();
        
        return (result > 0);
    }
    
    public List<GtPreventMaintenance> getGtPMs(String toolNum, String businessUnit, String intervalType, String pmType) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        if (!intervalType.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.EQ, "intervalType", intervalType));
        }
        if (!pmType.isEmpty()) {
            conditions.add(new QueryCondition(ConditionType.EQ, "pmType", pmType));
        }
        List<GtPreventMaintenance> gtPreventMaintenances = queryList(GtPreventMaintenance.class, conditions);
        return gtPreventMaintenances;     
    }

    //new (returns a list of GtIntervalResult)
    //distinct?
    //select distinct INTERVALS_QTY_TO_DATE, INTERVAL_TYPE, TOOL_NUM, BUSINESS_UNIT 
    //from GT_INTERVAL_RESULT  
    //where (TOOL_NUM = :TOOL_NUM) and (BUSINESS_UNIT = :BU) AND (R_STATUS = :R_STATUS)
    public List<GtIntervalResult> getGtIntervalResults(String toolNum, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<GtIntervalResult> gtIntervalResults = queryList(GtIntervalResult.class, conditions);
        return gtIntervalResults;         
    }

    // This method returns the list of GT Statuses for the drop-down in Asset Management screens.
    public List<GtStatus> getGtStatuses(List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));

        List<GtStatus> gtStatuses = queryList(GtStatus.class, conditions);
        return gtStatuses;     
    }


    public List<GtStatus> getGtStatuses(String businessUnit, List<String> gtStatusCodes) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.IN, "gtStatusCode", gtStatusCodes));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return queryList(GtStatus.class, conditions);
    }

    // This method returns the list of GT Tool Criticalities for the drop-down in Asset Management screens.
    public List<GtToolCriticality> gtToolCriticalities(String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        List<GtToolCriticality> toolCriticalities = queryList(GtToolCriticality.class, conditions);
        return toolCriticalities;     
    }

    // This method returns the list of Stock Room Locations for the drop-down in Asset Management screens.
    public List<GtLocation> getStockRoomLoctions(String businessUnit, String stockRoom, String gType) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        conditions.add(new QueryCondition(ConditionType.EQ, "stockRoom", stockRoom));
        conditions.add(new QueryCondition(ConditionType.EQ, "gtype", gType));
        List<GtLocation> stockRoomLoctions = queryList(GtLocation.class, conditions);
        return stockRoomLoctions;     
    }

    public GtMasterUsage gtMasterUsageForDataSegment(Long snAssetCustomDataPk) {
        return gtMasterUsageForDataSegment(snAssetCustomDataPk, sessionFactory.getCurrentSession());
    }
    public GtMasterUsage gtMasterUsageForDataSegment(Long snAssetCustomDataPk, Session session) {
//        StringBuilder sql = new StringBuilder(1024);
//        // find gtMasterUsage joining with SN_ASSET_CUSTOM_DATA on snAssetCustomDataPk
//        sql.append("SELECT GT_MASTER_USAGE.* ");
//        sql.append("FROM GT_MASTER_USAGE ");
//        sql.append("WHERE GT_MASTER_USAGE.SN_ASSET_CUSTOM_DATA_PK = :snAssetCustomDataPk ");
//        Session session = sessionFactory.getCurrentSession();
//        NativeQuery<GtMasterUsage> query = session.createNativeQuery(sql.toString(), GtMasterUsage.class);
//        query.setParameter("snAssetCustomDataPk", snAssetCustomDataPk);
        //Session session = sessionFactory.openSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "snAssetCustomDataPk", snAssetCustomDataPk));
        List<GtMasterUsage> gtMasterUsageList = queryList(GtMasterUsage.class, conditions, session);
        //session.close();
        return gtMasterUsageList.isEmpty()? null : gtMasterUsageList.get(0);
    }

    // delete record from gtMasterUsage based on snAssetCustomDataPk
    public void deleteGtMasterUsage(Long snAssetCustomDataPk, Session session) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("DELETE FROM GT_MASTER_USAGE ");
        sql.append("WHERE SN_ASSET_CUSTOM_DATA_PK = :snAssetCustomDataPk ");
        NativeQuery<GtMasterUsage> query = session.createNativeQuery(sql.toString(), GtMasterUsage.class);
        query.setParameter("snAssetCustomDataPk", snAssetCustomDataPk);
        query.executeUpdate();
    }

}
