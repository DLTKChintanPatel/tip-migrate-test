// LINT_TAG C870983C11628EC749F7F0A985129FECCD6886793E6C4F9A52B638E027DE733B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.domain.GtStockRoom;
import com.tiptech.tipqadatamodel.domain.GtStockRoomExt;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.dto.GtStockRoomDTO;
import com.tiptech.tipqadatamodel.dto.GtStockRoomRequestDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author SriHarsha
 */
@Repository(value = "GtStockRoomDAO")
@Transactional
public class GtStockRoomDAO extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    
    private GtTypeDOA gtTypeDAO;

    @Autowired
    private UtilDAO utilDAO;

    public List<GtStockRoom> getStockRoom(List<String> businessUnits, GtStockRoomRequestDTO req) {

//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(GtStockRoom.class);
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        
        if (!StringHelper.isNullorEmpty(req.getStockRoom())) {
            if (req.getStockRoom().contains("%") || req.getStockRoom().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"stockRoom", req.getStockRoom()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"stockRoom", req.getStockRoom()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getStockRoomDesc())) {
            if (req.getStockRoomDesc().contains("%") || req.getStockRoomDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"stockRoomDesc", req.getStockRoomDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"stockRoomDesc", req.getStockRoomDesc()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getEmpNumScanOnly())) {
            if (req.getEmpNumScanOnly().contains("%") || req.getEmpNumScanOnly().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE,"empNumScanOnly",  req.getEmpNumScanOnly()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ,"empNumScanOnly",  req.getEmpNumScanOnly()));
            }
        }

        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        
         if (!StringHelper.isNullorEmpty(req.getRStatus())) {
             conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", req.getRStatus()));
        }
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "stockRoom"));

        
        List<GtStockRoom> list =  queryList(GtStockRoom.class, conditions, orderConditions);
        return list;

    }
    
    public List<AcGtAccess> getToolTypeToStockRoomRel(List<String> securityGroups, String busUnit, List<String> gtypeList, List<String> buList) {
        List<AcGtAccess> response = new ArrayList<>();
        
        if (!gtypeList.isEmpty()) {

            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.IN,"securityGroup", securityGroups));
            conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", busUnit));
            conditions.add(new QueryCondition(ConditionType.IN,"gtype", gtypeList));
            List<AcGtAccess> queryResponse =  queryList(AcGtAccess.class, conditions);
            if(!isNull(queryResponse)){
                buList.add(busUnit);
                for(AcGtAccess acGtAccess : queryResponse){
                    GtStockRoom stockRoom = getStockRoom(acGtAccess.getStockRoom(), "A", acGtAccess.getBusinessUnit(), buList);
                    GtType gtType = gtTypeDAO.getGtType(acGtAccess.getGtype(), acGtAccess.getBusinessUnit(), buList);
                    if(stockRoom == null) {
                        continue;
                    }
                    acGtAccess.setStockRoomDesc(stockRoom != null ? stockRoom.getStockRoomDesc() : "");
                    acGtAccess.setGtTypeDesc(gtType != null ? gtType.getGtypeDesc() : "");
                    response.add(acGtAccess);
                }
            }
        } 
        return response;
    }

    public AcGtAccess getGtAccess(Session session, String securityGroup, String busUnit, long acGtsn) {
        AcGtAccess response = new AcGtAccess();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", busUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"acGtsn", acGtsn));
        List<AcGtAccess> queryResponse =  queryList(AcGtAccess.class, conditions, session);
        if(!isNull(queryResponse) && queryResponse.size() > 0){
            response = queryResponse.get(0);
        }
        return response;
    }

    public AcGtAccess getGtAccess(Session session, String securityGroup, String stockRoom, String gtype, String businessUnit) {
        AcGtAccess response = new AcGtAccess();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"securityGroup", securityGroup));
        conditions.add(new QueryCondition(ConditionType.EQ,"businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ,"gtype", gtype));
        conditions.add(new QueryCondition(ConditionType.EQ,"stockRoom", stockRoom));
        List<AcGtAccess> queryResponse =  queryList(AcGtAccess.class, conditions, session);
        if(!isNull(queryResponse) && queryResponse.size() > 0){
            response = queryResponse.get(0);
        }
        return response;
    }

    public GtStockRoom getStockRoom(String stockRoom, String rstatus, String businessUnit, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"stockRoom", stockRoom));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.EQ,"RStatus", rstatus));
        List<GtStockRoom> response =  queryList(GtStockRoom.class, conditions);
        GtStockRoom gtStockRoom = null;
        if (response != null && !response.isEmpty()) {
            gtStockRoom = response.get(0);
            if (response.size() > 1) {
                for (GtStockRoom gtSR : response) {
                    if (businessUnit.equals(gtSR.getBusinessUnit())) {
                        gtStockRoom = gtSR;
                        break;
                    }
                }
            }
        }
        return gtStockRoom;
    }
    
    public GtStockRoomExt getStockRoomExt(String stockRoom, String businessUnit, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"stockRoom", stockRoom, "gtStockRoomExtId"));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits, "gtStockRoomExtId"));

        List<GtStockRoomExt> response =  queryList(GtStockRoomExt.class, conditions);
        GtStockRoomExt gtStockRoomExt = null;
        if (response != null && !response.isEmpty()) {
            gtStockRoomExt = response.get(0);
            if (response.size() > 1) {
                for (GtStockRoomExt gtSR : response) {
                    if (businessUnit.equals(gtSR.getBusinessUnit())) {
                        gtStockRoomExt = gtSR;
                        break;
                    }
                }
            }
        }
        return gtStockRoomExt;
    }

    public List<GtStockRoom> duplicateStockRoomList(String stockRoom, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ,"stockRoom", stockRoom));
        conditions.add(new QueryCondition(ConditionType.IN,"businessUnit", businessUnits));
        List<GtStockRoom> response =  queryList(GtStockRoom.class, conditions);
        return response;
    }
    
    public Boolean saveOrUpdate(Object object){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(object); 
            tx.commit(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            }
            throw e; 
        } finally {
            session.close();
        }
        return isSuccess;
    }

    public void saveOrUpdateStockRoom(GtStockRoom stockRoom, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(stockRoom);
            } else {
                session.update(stockRoom);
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

    public GtStockRoomDTO saveOrUpdateStockRoom(GtStockRoom stockRoom, String user) {
        Session session = sessionFactory.getCurrentSession();
        return saveOrUpdateStockRoom(session, stockRoom, user);
    }
    
    public GtStockRoomDTO saveOrUpdateStockRoom(Session session, GtStockRoom stockRoom, String user) {
        Date now = utilDAO.getCurrentUTCDate();
        GtStockRoomExt ext;
        
        session.saveOrUpdate(stockRoom);
        
        String sql = "SELECT * FROM GT_STOCK_ROOM_EXT WHERE BUSINESS_UNIT = :bu AND STOCK_ROOM = :sr";
        NativeQuery query = session.createNativeQuery(sql);
        query.addEntity(GtStockRoomExt.class);
        query.setParameter("bu", stockRoom.getBusinessUnit());
        query.setParameter("sr", stockRoom.getStockRoom());
        ext = (GtStockRoomExt) query.uniqueResult();

        if ( ext == null ) {
            ext = new GtStockRoomExt();
            ext.setBusinessUnit(stockRoom.getBusinessUnit());
            ext.setStockRoom(stockRoom.getStockRoom());
        } 
        
        ext.setRevisedBy(user);
        ext.setDateRevised(now);
        session.saveOrUpdate(ext);
        
        GtStockRoomDTO dto = new GtStockRoomDTO();
        PropertyHelper.copyProperties(stockRoom, dto);
        String[] exclude = { "businessUnit", "stockRoom" };
        PropertyHelper.copyProperties(ext, dto, exclude);
        
        return dto;
    }

    public void deleteStockRoom(GtStockRoom stockRoom) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(stockRoom);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }

    public List<GtStockRoom> getGtStockRoomList(List<String> stockRoomList, List<String> businessUnitList, String rStatus) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "stockRoom", stockRoomList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        if (!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        return queryList(GtStockRoom.class, conditions);
    }
}
