package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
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
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.ProjectionList;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ToolDAO")
@Transactional
public class ToolDAO extends BaseDAO {
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    final static Logger logger = LogManager.getLogger(ToolDAO.class);
    
    public GtMaster getToolNumber(String toolNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtMaster.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("toolNum", toolNumber));
        GtMaster gtMaster = (GtMaster) cr.uniqueResult();
        return gtMaster;        
    }
    
    public GtStatus getToolStatus(String gtStatusCode, String businessUnit, String masterBusinessUnit) {
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStatus.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("gtStatusCode", gtStatusCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        GtStatus gtStatus = (GtStatus) cr.uniqueResult();
        return gtStatus;  
    }
    
    public GtType getGtType(String gtype, String businessUnit, String masterBusinessUnit) {  
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtType.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList)); 
        cr.add(Restrictions.eq("gtype", gtype));
        GtType gtType = (GtType) cr.uniqueResult();
        return gtType; 
    }
    
    public GtType getGtType(String gtype, String stockRoom, String businessUnit, String masterBusinessUnit) {
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(masterBusinessUnit);
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtType.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList)); 
        cr.add(Restrictions.eq("gtype", gtype));
        cr.add(Restrictions.eq("defaultStockRoom", stockRoom));
        GtType gtType = (GtType) cr.uniqueResult();
        return gtType; 
    }

    public GtMaster getGtMaster(String toolNum, String businessUnit, String toolType, String stockRoom) {
        Session session = sessionFactory.getCurrentSession();
	Criteria cr = session.createCriteria(GtMaster.class);
	cr.add(Restrictions.eq("businessUnit", businessUnit));
	cr.add(Restrictions.eq("toolNum", toolNum));
        cr.add(Restrictions.eq("RStatus", "A"));
	//mob 10/31/2016 #32049: Added toolType and stockRoom
        if (!isNull(toolType)) {
            cr.add(Restrictions.eq("gtype", toolType));
        }
	if (!isNull(stockRoom)) {
            cr.add(Restrictions.eq("stockRoom", stockRoom));
        }
	GtMaster gtMaster = (GtMaster) cr.uniqueResult();
	return gtMaster;         
    }
                
    public GtPreventMaintenance getGtPM(String toolNum, String businessUnit) {
        String PMTYPE = "Uses";
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtPreventMaintenance.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("toolNum", toolNum));
        cr.add(Restrictions.eq("pmType", PMTYPE));
        GtPreventMaintenance gtPreventMaintenance = (GtPreventMaintenance) cr.uniqueResult();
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
    
    public void saveGtMasterUsage(GtMasterUsage gtMasterUsage) throws Exception {
        ZNextId zNextId = null;
        
        if (gtMasterUsage.getGtUsageSn()== 0) {
            zNextId = getNext("GT_MASTER_USAGE", gtMasterUsage.getBusinessUnit(), "GT_USAGE_SN");
            gtMasterUsage.setGtUsageSn(zNextId.getNextId());
        }         
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            session.saveOrUpdate(gtMasterUsage);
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

            GtMasterHist gtMasterHist = new GtMasterHist();
            BeanUtils.copyProperties(gtMasterHist, gtMaster);
            session.saveOrUpdate(gtMaster);
            session.save(gtMasterHist);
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
        }
        if (!StringHelper.isNullorEmpty(snFieldName)) {           
            Session session = sessionFactory.getCurrentSession();
            
            DetachedCriteria maxUseSnQuery = DetachedCriteria.forClass(classType);

            Projection proj = Projections.max(snFieldName);
            maxUseSnQuery.add(Restrictions.eq("businessUnit", businessUnit));
            maxUseSnQuery.add(Restrictions.eq("toolNum", toolNum));
            maxUseSnQuery.add(Restrictions.eq("gtype", toolType));      
            maxUseSnQuery.setProjection(proj);      

            Criteria cr = session.createCriteria(classType);
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            cr.add(Restrictions.eq("toolNum", toolNum));
            cr.add(Restrictions.eq("gtype", toolType));
            cr.add(Subqueries.propertyEq(snFieldName, maxUseSnQuery));

            gtObj = (T) cr.uniqueResult();
        }
	return gtObj;
    }
    
    public List<GtTstStation> getGtTstStations(String toolNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtTstStation.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("toolNum", toolNum));
        List<GtTstStation> gtTstStations = cr.list();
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
        sql.append("  and GT_STATUS.PREVENT_TRANS_CHK_OUT = 'T' ");
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("TOOL_NUM", toolNum);
        query.setParameter("GTYPE", toolType);
        query.setParameter("STOCK_ROOM", stockRoom);
        query.setParameter("BU", businessUnit);
        BigDecimal count = (BigDecimal) query.uniqueResult();
        
        return (count.intValue() > 0);
    }
    
    public List<GtPreventMaintenance> getGtPMs(String toolNum, String businessUnit, String intervalType, String pmType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtPreventMaintenance.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("toolNum", toolNum));
        if (!intervalType.isEmpty()) {
            cr.add(Restrictions.eq("intervalType", intervalType));
        }
        if (!pmType.isEmpty()) {
            cr.add(Restrictions.eq("pmType", pmType));
        }
        List<GtPreventMaintenance> gtPreventMaintenances = cr.list();
        return gtPreventMaintenances;     
    }

    //new (returns a list of GtIntervalResult)
    //distinct?
    //select distinct INTERVALS_QTY_TO_DATE, INTERVAL_TYPE, TOOL_NUM, BUSINESS_UNIT 
    //from GT_INTERVAL_RESULT  
    //where (TOOL_NUM = :TOOL_NUM) and (BUSINESS_UNIT = :BU) AND (R_STATUS = :R_STATUS)
    public List<GtIntervalResult> getGtIntervalResults(String toolNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtIntervalResult.class);
        cr.add(Restrictions.eq("toolNum", toolNum));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GtIntervalResult> gtIntervalResults = cr.list();
        return gtIntervalResults;         
    }

    // This method returns the list of GT Statuses for the drop-down in Asset Management screens.
    public List<GtStatus> getGtStatuses(String businessUnit) {
        GBusinessUnit record = businessUnitDAO.getGBusinessUnit(businessUnit);
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(record.getParentBu());
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtStatus.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GtStatus> gtStatuses = cr.list();
        return gtStatuses;     
    }

    // This method returns the list of GT Tool Criticalities for the drop-down in Asset Management screens.
    public List<GtToolCriticality> gtToolCriticalities(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtToolCriticality.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        List<GtToolCriticality> toolCriticalities = cr.list();
        return toolCriticalities;     
    }

    // This method returns the list of Stock Room Locations for the drop-down in Asset Management screens.
    public List<GtLocation> getStockRoomLoctions(String businessUnit, String stockRoom, String gType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtLocation.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("stockRoom", stockRoom));
        cr.add(Restrictions.eq("gtype", gType));
        List<GtLocation> stockRoomLoctions = cr.list();
        return stockRoomLoctions;     
    }

}
