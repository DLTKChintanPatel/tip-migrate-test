// LINT_TAG 78E90AE30DE2CBAFF70F990DB13015EA7F4B9B6F638F186EC35D88F968EFCE6A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ApqSubscriptionRelation;
import com.tiptech.tipqadatamodel.domain.CaSubscriptionRelation;
import com.tiptech.tipqadatamodel.domain.ChSubscriptionRelation;
import com.tiptech.tipqadatamodel.domain.CmSubscriptionRelation;
import com.tiptech.tipqadatamodel.domain.FmeSubscriptionRelation;
import com.tiptech.tipqadatamodel.domain.GSubscriptionIdent;
import com.tiptech.tipqadatamodel.domain.NcSubscriptionRelation;
import com.tiptech.tipqadatamodel.domain.RskSubscriptionRelation;
import com.tiptech.tipqadatamodel.dto.ApqSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.FmeSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionDeleteRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Objects;

/**
 *
 * @author lgh
 */

@Repository(value = "SubscriptionDAO")
@Transactional
public class SubscriptionDAO extends BaseDAO {
    
    @Autowired
    private UtilDAO utilDAO;
    
    public List<NcSubscriptionInfoDTO> getNcSubscriptionList(Session session, NcSubscriptionListRequestDTO req, boolean canSendEmailOnly){
        List<NcSubscriptionInfoDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT " +
                   " ns.ncsn,"+
                   " ns.SUBSCRIPTION_IDENT,"+
                   " ns.loginid,"+
                   " ac.firstname,"+
                   " ac.lastname,"+
                   " ab.DEPT_NUM,"+
                   " d.DEPT_NAME,"+
                   " ab.PERSONNEL_TITLE,"+
                   " ac.phone,"+
                   " ac.PHONE_EXTENSION,"+
                   " ac.email,"+
                   " ns.DATE_MODIFIED,"+
                   " ns.WHO_MODIFIED,"+
                   " ns.BUSINESS_UNIT,"+
                   " ns.NC_SUBSCRIPTION_RELATION_PK"+
                   " FROM NC_SUBSCRIPTION_RELATION NS LEFT JOIN AC_IDS AC ON NS.LOGINID = AC.LOGINID"+
                   "      LEFT JOIN AC_IDS_BUM AB ON AB.LOGINID = AC.LOGINID AND AB.BUSINESS_UNIT = NS.BUSINESS_UNIT LEFT JOIN G_DEPARTMENTS D ON AB.DEPT_NUM = D.DEPT_NUMBER"+
                   " WHERE (NS.BUSINESS_UNIT in (:businessUnits))"+
                   " AND AC.R_STATUS = 'A'"+
                   " AND AB.ALLOW_BU_ACCESS = 'T'");
        if(!StringHelper.isNullorEmpty(req.getLoginId())){
            if(req.getLoginId().contains("%") || req.getLoginId().contains("_")){
                sql.append(" AND NS.LOGINID LIKE :loginId");
              }else{
                sql.append(" AND NS.LOGINID = :loginId");
            } 
        }
        if(!Objects.isNull(req.getNcsn())){
            sql.append(" AND NS.NCSN = :ncsn");
        }

        if(canSendEmailOnly){
            sql.append(" AND AC.RECEIVE_NC_EMAIL = 'T' ");
        }
        
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("businessUnits", req.getBusinessUnit());
        
        if(!StringHelper.isNullorEmpty(req.getLoginId())){
           query.setParameter("loginId", req.getLoginId());
        }
        if(!Objects.isNull(req.getNcsn())){
           query.setParameter("ncsn", req.getNcsn());
        }
        
        List<Object[]> queryResult = query.list();
        for(Object[] element : queryResult){
            NcSubscriptionInfoDTO temp = new NcSubscriptionInfoDTO();
            temp.setNcsn((BigDecimal) element[0]);
            temp.setSubscriptionIdent((String) element[1]);
            temp.setLoginId((String) element[2]);
            temp.setFirstName((String) element[3]);
            temp.setLastName((String) element[4]);
            temp.setDeptNum((String) element[5]);
            temp.setDeptName((String) element[6]);
            temp.setPersonnelTitle((String) element[7]);
            temp.setPhone((String) element[8]);
            temp.setPhoneExtension((String) element[9]);
            temp.setEmail((String) element[10]);
            temp.setDateModified((Date) element[11]);
            temp.setWhoModified((String) element[12]);
            temp.setBusinessUnit((String) element[13]);
            temp.setNcSubscriptionRelationPk((BigDecimal) element[14]);
            response.add(temp);
         }
        
        return response;
    }

    public List<CaSubscriptionInfoDTO> getCaSubscriptionList(Session session, CaSubscriptionListRequestDTO req, boolean canSendEmailOnly){
        List<CaSubscriptionInfoDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT " +
                   " ca.casn,"+
                   " ca.SUBSCRIPTION_IDENT,"+
                   " ca.loginid,"+
                   " ac.firstname,"+
                   " ac.lastname,"+
                   " ab.DEPT_NUM,"+
                   " d.DEPT_NAME,"+
                   " ab.PERSONNEL_TITLE,"+
                   " ac.phone,"+
                   " ac.PHONE_EXTENSION,"+
                   " ac.email,"+
                   " ca.DATE_MODIFIED,"+
                   " ca.WHO_MODIFIED,"+
                   " ca.BUSINESS_UNIT,"+
                   " ca.CA_SUBSCRIPTION_RELATION_PK"+
                   " FROM CA_SUBSCRIPTION_RELATION CA LEFT JOIN AC_IDS AC ON CA.LOGINID = AC.LOGINID"+
                   "      LEFT JOIN AC_IDS_BUM AB ON AB.LOGINID = AC.LOGINID AND AB.BUSINESS_UNIT = CA.BUSINESS_UNIT LEFT JOIN G_DEPARTMENTS D ON AB.DEPT_NUM = D.DEPT_NUMBER"+
                   " WHERE (CA.BUSINESS_UNIT in (:businessUnits))"+
                   " AND AC.R_STATUS = 'A'"+
                   " AND AB.ALLOW_BU_ACCESS = 'T'");
        if(!StringHelper.isNullorEmpty(req.getLoginId())){
            if(req.getLoginId().contains("%") || req.getLoginId().contains("_")){
                sql.append(" AND CA.LOGINID LIKE :loginId");
              }else{
                sql.append(" AND CA.LOGINID = :loginId");
            } 
        }
        if(!Objects.isNull(req.getCasn())){
            sql.append(" AND CA.CASN = :casn");
        }
        if(canSendEmailOnly){
            sql.append(" AND AC.RECEIVE_CA_EMAIL = 'T' ");
        }
        
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }

        NativeQuery query = session.createSQLQuery(sql.toString());
        
        query.setParameter("businessUnits", req.getBusinessUnit());
        
        if(!StringHelper.isNullorEmpty(req.getLoginId())){
           query.setParameter("loginId", req.getLoginId());
        }
        if(!Objects.isNull(req.getCasn())){
           query.setParameter("casn", req.getCasn());
        }
        
        List<Object[]> queryResult = query.list();
        for(Object[] element : queryResult){
            CaSubscriptionInfoDTO temp = new CaSubscriptionInfoDTO();
            temp.setCasn((BigDecimal) element[0]);
            temp.setSubscriptionIdent((String) element[1]);
            temp.setLoginId((String) element[2]);
            temp.setFirstName((String) element[3]);
            temp.setLastName((String) element[4]);
            temp.setDeptNum((String) element[5]);
            temp.setDeptName((String) element[6]);
            temp.setPersonnelTitle((String) element[7]);
            temp.setPhone((String) element[8]);
            temp.setPhoneExtension((String) element[9]);
            temp.setEmail((String) element[10]);
            temp.setDateModified((Date) element[11]);
            temp.setWhoModified((String) element[12]);
            temp.setBusinessUnit((String) element[13]);
            temp.setCaSubscriptionRelationPk((BigDecimal) element[14]);
            response.add(temp);
         }
        
        return response;
    }

    
    public List<ChSubscriptionInfoDTO> getChSubscriptionList(Session session, ChSubscriptionListRequestDTO req, boolean canSendEmailOnly){
        List<ChSubscriptionInfoDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT " +
                   " ns.chsn,"+
                   " ns.SUBSCRIPTION_IDENT,"+
                   " ns.loginid,"+
                   " ac.firstname,"+
                   " ac.lastname,"+
                   " ab.DEPT_NUM,"+
                   " d.DEPT_NAME,"+
                   " ab.PERSONNEL_TITLE,"+
                   " ac.phone,"+
                   " ac.PHONE_EXTENSION,"+
                   " ac.email,"+
                   " ns.DATE_MODIFIED,"+
                   " ns.WHO_MODIFIED,"+
                   " ns.BUSINESS_UNIT,"+
                   " ns.CH_SUBSCRIPTION_RELATION_PK"+
                   " FROM CH_SUBSCRIPTION_RELATION NS LEFT JOIN AC_IDS AC ON NS.LOGINID = AC.LOGINID"+
                   "      LEFT JOIN AC_IDS_BUM AB ON AB.LOGINID = AC.LOGINID AND AB.BUSINESS_UNIT = NS.BUSINESS_UNIT LEFT JOIN G_DEPARTMENTS D ON AB.DEPT_NUM = D.DEPT_NUMBER"+
                   " WHERE (NS.BUSINESS_UNIT = :businessUnit)"+
                   " AND AC.R_STATUS = 'A'"+
                   " AND AB.ALLOW_BU_ACCESS = 'T'");
        if(!StringHelper.isNullorEmpty(req.getLoginId())){
            if(req.getLoginId().contains("%") || req.getLoginId().contains("_")){
                sql.append(" AND NS.LOGINID LIKE :loginId");
              }else{
                sql.append(" AND NS.LOGINID = :loginId");
            } 
        }
        if(!Objects.isNull(req.getChsn())){
            sql.append(" AND NS.CHSN = :chsn");
        }

        if(canSendEmailOnly){
            sql.append(" AND AC.RECEIVE_CH_EMAIL = 'T' ");
        }
        
        if(session == null){
            session = sessionFactory.getCurrentSession();
        }

        NativeQuery query = session.createSQLQuery(sql.toString());
        
        query.setParameter("businessUnit", req.getBusinessUnit());
        
        if(!StringHelper.isNullorEmpty(req.getLoginId())){
           query.setParameter("loginId", req.getLoginId());
        }
        if(!Objects.isNull(req.getChsn())){
           query.setParameter("chsn", req.getChsn());
        }
        
        List<Object[]> queryResult = query.list();
        for(Object[] element : queryResult){
            ChSubscriptionInfoDTO temp = new ChSubscriptionInfoDTO();
            temp.setChsn((BigDecimal) element[0]);
            temp.setSubscriptionIdent((String) element[1]);
            temp.setLoginId((String) element[2]);
            temp.setFirstName((String) element[3]);
            temp.setLastName((String) element[4]);
            temp.setDeptNum((String) element[5]);
            temp.setDeptName((String) element[6]);
            temp.setPersonnelTitle((String) element[7]);
            temp.setPhone((String) element[8]);
            temp.setPhoneExtension((String) element[9]);
            temp.setEmail((String) element[10]);
            temp.setDateModified((Date) element[11]);
            temp.setWhoModified((String) element[12]);
            temp.setBusinessUnit((String) element[13]);
            temp.setChSubscriptionRelationPk((BigDecimal) element[14]);
            response.add(temp);
         }
        
        return response;
    }

    public BaseDTO updateNcSubscriptionRelation(NcSubscriptionUpdateRequestDTO req, String whoModified) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "ncSubscriptionRelationPk", req.getNcSubscriptionRelationPk()));
            NcSubscriptionRelation relation = querySingle(session, NcSubscriptionRelation.class, conditions);
            relation.setLoginid(req.getLoginId());
            relation.setSubscriptionIdent(req.getSubscriptionIdent());
            relation.setDateModified(utilDAO.getCurrentUTCDate());
            relation.setWhoModified(whoModified);
            session.update(relation);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }
    
    public BaseDTO saveNcSubscriptionRelation(NcSubscriptionRelation relation) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", relation.getNcsn()));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", relation.getBusinessUnit()));
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", relation.getLoginid()));
            List<NcSubscriptionRelation> results = queryList(NcSubscriptionRelation.class, conditions, session);
            if(results.size() == 0) {
                session.save(relation);
                tx.commit();
                session.close();
            } else {
                response.setMessage("DUPLICATE_SUBSCRIBED_LOGIN_ID_FOR_NC");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }
    
    public BaseDTO deleteNcSubscriptionRelation(NcSubscriptionDeleteRequestDTO req) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "ncsn", req.getNcsn()));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", req.getBusinessUnit()));
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", req.getLoginId()));
            NcSubscriptionRelation relation = querySingle(session, NcSubscriptionRelation.class, conditions);
            if(relation != null) {
                session.delete(relation);
                tx.commit();
                session.close();
            } else {
                response.setMessage("ATTEMPTED_TO_DELETE_NONEXISTENT_NC_SUBSCRIPTION");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }

    public BaseDTO updateCaSubscriptionRelation(CaSubscriptionUpdateRequestDTO req, String whoModified) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "caSubscriptionRelationPk", req.getCaSubscriptionRelationPk()));
            CaSubscriptionRelation relation = querySingle(session, CaSubscriptionRelation.class, conditions);
            relation.setLoginid(req.getLoginId());
            relation.setSubscriptionIdent(req.getSubscriptionIdent());
            relation.setDateModified(utilDAO.getCurrentUTCDate());
            relation.setWhoModified(whoModified);
            session.update(relation);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }
    
    public BaseDTO saveCaSubscriptionRelation(CaSubscriptionRelation relation) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "casn", relation.getCasn()));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", relation.getBusinessUnit()));
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", relation.getLoginid()));
            List<CaSubscriptionRelation> results = queryList(CaSubscriptionRelation.class, conditions, session);
            if(results.size() == 0) {
                session.save(relation);
                tx.commit();
                session.close();
            } else {
                response.setMessage("DUPLICATE_SUBSCRIBED_LOGIN_ID_FOR_CA");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }
    
    public BaseDTO deleteCaSubscriptionRelation(CaSubscriptionDeleteRequestDTO req) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "casn", req.getCasn()));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", req.getBusinessUnit()));
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", req.getLoginId()));
            CaSubscriptionRelation relation = querySingle(session, CaSubscriptionRelation.class, conditions);
            if(relation != null) {
                session.delete(relation);
                tx.commit();
                session.close();
            } else {
                response.setMessage("ATTEMPTED_TO_DELETE_NONEXISTENT_NC_SUBSCRIPTION");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }

    public List<GSubscriptionIdent> getSubscriptionIdents(String subscriptionIdent, String subscriptionDesc, String rStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));

        if(!StringHelper.isNullorEmpty(subscriptionIdent)) {
            if(subscriptionIdent.contains("%") || subscriptionIdent.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "subscriptionIdent", subscriptionIdent));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "subscriptionIdent", subscriptionIdent));
            }
        }

        if(!StringHelper.isNullorEmpty(subscriptionDesc)) {
            if(subscriptionDesc.contains("%") || subscriptionDesc.contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "subscriptionDesc", subscriptionDesc));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "subscriptionDesc", subscriptionDesc));
            }
        }

        if(!StringHelper.isNullorEmpty(rStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", rStatus));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC,"subscriptionIdent"));
        return queryList(GSubscriptionIdent.class, conditions, orders, session);
    }
    
    public GSubscriptionIdent saveOrUpdateSubscriptionIdentRecord(GSubscriptionIdent record, boolean isNew) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew){
                session.save(record);
            } else {
                session.update(record);
            }
            tx.commit();
            session.close();
        } catch (Exception e) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return record;
    }
    
    public BaseDTO updateChSubscriptionRelation(ChSubscriptionUpdateRequestDTO req, String whoModified) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "chSubscriptionRelationPk", req.getChSubscriptionRelationPk()));
            ChSubscriptionRelation relation = querySingle(session, ChSubscriptionRelation.class, conditions);
            relation.setLoginid(req.getLoginId());
            relation.setSubscriptionIdent(req.getSubscriptionIdent());
            relation.setDateModified(utilDAO.getCurrentUTCDate());
            relation.setWhoModified(whoModified);
            session.update(relation);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }
    
    public BaseDTO saveChSubscriptionRelation(ChSubscriptionRelation relation) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "chsn", relation.getChsn()));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", relation.getBusinessUnit()));
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", relation.getLoginid()));
            List<ChSubscriptionRelation> results = queryList(ChSubscriptionRelation.class, conditions, session);
            if(results.isEmpty()) {
                session.save(relation);
                tx.commit();
                session.close();
            } else {
                response.setMessage("DUPLICATE_SUBSCRIBED_LOGIN_ID");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }
    
    public BaseDTO deleteChSubscriptionRelation(ChSubscriptionDeleteRequestDTO req) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);

        try {
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "chsn", req.getChsn()));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", req.getBusinessUnit()));
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", req.getLoginId()));
            ChSubscriptionRelation relation = querySingle(session, ChSubscriptionRelation.class, conditions);
            if(relation != null) {
                session.delete(relation);
                tx.commit();
                session.close();
            } else {
                response.setMessage("ATTEMPTED_TO_DELETE_NONEXISTENT_NC_SUBSCRIPTION");
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
            }
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
        return response;
    }

    public List<ApqSubscriptionInfoDTO> getApqSubscriptionListByApqsn(Session session, long apqsn, String businessUnit,
                                                                      boolean canSendEmailOnly){
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<ApqSubscriptionInfoDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT " +
                "   APQ_SUBSCRIPTION_RELATION.APQSN, \n"+
                "   APQ_SUBSCRIPTION_RELATION.SUBSCRIPTION_IDENT, \n"+
                "   APQ_SUBSCRIPTION_RELATION.loginid, \n"+
                "   AC_IDS.firstname, \n"+
                "   AC_IDS.lastname, \n"+
                "   AC_IDS_BUM.DEPT_NUM, \n"+
                "   G_DEPARTMENTS.DEPT_NAME, \n"+
                "   AC_IDS_BUM.PERSONNEL_TITLE, \n"+
                "   AC_IDS.phone, \n"+
                "   AC_IDS.PHONE_EXTENSION, \n"+
                "   AC_IDS.email, \n"+
                "   APQ_SUBSCRIPTION_RELATION.DATE_MODIFIED, \n"+
                "   APQ_SUBSCRIPTION_RELATION.WHO_MODIFIED, \n"+
                "   APQ_SUBSCRIPTION_RELATION.BUSINESS_UNIT, \n"+
                "   APQ_SUBSCRIPTION_RELATION.APQ_SUBSCRIPTION_RELATION_PK \n"+
                " FROM APQ_SUBSCRIPTION_RELATION APQ_SUBSCRIPTION_RELATION \n" +
                "   LEFT JOIN AC_IDS AC_IDS ON APQ_SUBSCRIPTION_RELATION.LOGINID = AC_IDS.LOGINID \n"+
                "   LEFT JOIN AC_IDS_BUM AC_IDS_BUM \n" +
                "       ON AC_IDS_BUM.LOGINID = AC_IDS.LOGINID \n" +
                "           AND AC_IDS_BUM.BUSINESS_UNIT = APQ_SUBSCRIPTION_RELATION.BUSINESS_UNIT \n" +
                "   LEFT JOIN G_DEPARTMENTS G_DEPARTMENTS ON AC_IDS_BUM.DEPT_NUM = G_DEPARTMENTS.DEPT_NUMBER \n"+
                " WHERE (APQ_SUBSCRIPTION_RELATION.BUSINESS_UNIT = :businessUnit) \n"+
                "       AND AC_IDS.R_STATUS = 'A' \n"+
                "       AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T' \n");

        if(apqsn > 0L){
            sql.append(" AND APQ_SUBSCRIPTION_RELATION.APQSN = :apqsn");
        }

//        if(canSendEmailOnly){
//            sql.append(" AND AC_IDS.RECEIVE_APQ_EMAIL = 'T' ");
//        }

        NativeQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);

        if(apqsn > 0L){
            query.setParameter("apqsn", apqsn);
        }

        List<Object[]> queryResult = query.list();
        for(Object[] element : queryResult){
            response.add(new ApqSubscriptionInfoDTO(element));
        }

        return response;
    }

    public ApqSubscriptionRelation getApqSubscriptionRelationByApqSnLoginId (String loginId, long apqsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "apqsn", apqsn));
        return querySingle(ApqSubscriptionRelation.class, conditions);
    }

    public List<CmSubscriptionInfoDTO> getCmSubscriptionListByCmsn(Session session, long cmsn, String businessUnit,
                                                                   boolean canSendEmailOnly){
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<CmSubscriptionInfoDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT " +
                "   CM_SUBSCRIPTION_RELATION.CMSN, \n"+
                "   CM_SUBSCRIPTION_RELATION.SUBSCRIPTION_IDENT, \n"+
                "   CM_SUBSCRIPTION_RELATION.loginid, \n"+
                "   AC_IDS.firstname, \n"+
                "   AC_IDS.lastname, \n"+
                "   AC_IDS_BUM.DEPT_NUM, \n"+
                "   G_DEPARTMENTS.DEPT_NAME, \n"+
                "   AC_IDS_BUM.PERSONNEL_TITLE, \n"+
                "   AC_IDS.phone, \n"+
                "   AC_IDS.PHONE_EXTENSION, \n"+
                "   AC_IDS.email, \n"+
                "   CM_SUBSCRIPTION_RELATION.DATE_MODIFIED, \n"+
                "   CM_SUBSCRIPTION_RELATION.WHO_MODIFIED, \n"+
                "   CM_SUBSCRIPTION_RELATION.BUSINESS_UNIT, \n"+
                "   CM_SUBSCRIPTION_RELATION.CM_SUBSCRIPTION_RELATION_PK \n"+
                " FROM CM_SUBSCRIPTION_RELATION CM_SUBSCRIPTION_RELATION \n" +
                "   LEFT JOIN AC_IDS AC_IDS ON CM_SUBSCRIPTION_RELATION.LOGINID = AC_IDS.LOGINID \n"+
                "   LEFT JOIN AC_IDS_BUM AC_IDS_BUM \n" +
                "       ON AC_IDS_BUM.LOGINID = AC_IDS.LOGINID \n" +
                "           AND AC_IDS_BUM.BUSINESS_UNIT = CM_SUBSCRIPTION_RELATION.BUSINESS_UNIT \n" +
                "   LEFT JOIN G_DEPARTMENTS G_DEPARTMENTS ON AC_IDS_BUM.DEPT_NUM = G_DEPARTMENTS.DEPT_NUMBER \n"+
                " WHERE (CM_SUBSCRIPTION_RELATION.BUSINESS_UNIT = :businessUnit) \n"+
                "       AND AC_IDS.R_STATUS = 'A' \n"+
                "       AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T' \n");

        if(cmsn > 0L){
            sql.append(" AND CM_SUBSCRIPTION_RELATION.CMSN = :cmsn");
        }

        if(canSendEmailOnly){
            sql.append(" AND AC_IDS.RECEIVE_CM_EMAIL = 'T' ");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);

        if(cmsn > 0L){
            query.setParameter("cmsn", cmsn);
        }

        List<Object[]> queryResult = query.list();
        for(Object[] element : queryResult){
            response.add(new CmSubscriptionInfoDTO(element));
        }

        return response;
    }

    public CmSubscriptionRelation getCmSubscriptionRelationByCmSnLoginId (String loginId, long cmsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "cmsn", cmsn));
        return querySingle(CmSubscriptionRelation.class, conditions);
    }

	public ChSubscriptionRelation getChSubscriptionRelationByChSnLoginId(String loginId, long chsn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "chsn", chsn));
        return querySingle(ChSubscriptionRelation.class, conditions);
    }

    public List<FmeSubscriptionInfoDTO> getFmeSubscriptionListByFmesn(Session session, long fmesn, String businessUnit,
                                                                      boolean canSendEmailOnly){
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<FmeSubscriptionInfoDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT " +
                "   FME_SUBSCRIPTION_RELATION.FMESN, \n"+
                "   FME_SUBSCRIPTION_RELATION.SUBSCRIPTION_IDENT, \n"+
                "   FME_SUBSCRIPTION_RELATION.loginid, \n"+
                "   AC_IDS.firstname, \n"+
                "   AC_IDS.lastname, \n"+
                "   AC_IDS_BUM.DEPT_NUM, \n"+
                "   G_DEPARTMENTS.DEPT_NAME, \n"+
                "   AC_IDS_BUM.PERSONNEL_TITLE, \n"+
                "   AC_IDS.phone, \n"+
                "   AC_IDS.PHONE_EXTENSION, \n"+
                "   AC_IDS.email, \n"+
                "   FME_SUBSCRIPTION_RELATION.DATE_MODIFIED, \n"+
                "   FME_SUBSCRIPTION_RELATION.WHO_MODIFIED, \n"+
                "   FME_SUBSCRIPTION_RELATION.BUSINESS_UNIT, \n"+
                "   FME_SUBSCRIPTION_RELATION.FME_SUBSCRIPTION_RELATION_PK \n"+
                " FROM FME_SUBSCRIPTION_RELATION FME_SUBSCRIPTION_RELATION \n" +
                "   LEFT JOIN AC_IDS AC_IDS ON FME_SUBSCRIPTION_RELATION.LOGINID = AC_IDS.LOGINID \n"+
                "   LEFT JOIN AC_IDS_BUM AC_IDS_BUM \n" +
                "       ON AC_IDS_BUM.LOGINID = AC_IDS.LOGINID \n" +
                "           AND AC_IDS_BUM.BUSINESS_UNIT = FME_SUBSCRIPTION_RELATION.BUSINESS_UNIT \n" +
                "   LEFT JOIN G_DEPARTMENTS G_DEPARTMENTS ON AC_IDS_BUM.DEPT_NUM = G_DEPARTMENTS.DEPT_NUMBER \n"+
                " WHERE (FME_SUBSCRIPTION_RELATION.BUSINESS_UNIT = :businessUnit) \n"+
                "       AND AC_IDS.R_STATUS = 'A' \n"+
                "       AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T' \n");

        if(fmesn > 0L){
            sql.append(" AND FME_SUBSCRIPTION_RELATION.FMESN = :fmesn");
        }

//        if(canSendEmailOnly){
//            sql.append(" AND AC_IDS.RECEIVE_FME_EMAIL = 'T' ");
//        }

        NativeQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);

        if(fmesn > 0L){
            query.setParameter("fmesn", fmesn);
        }

        List<Object[]> queryResult = query.list();
        for(Object[] element : queryResult){
            response.add(new FmeSubscriptionInfoDTO(element));
        }

        return response;
    }

    public List<RskSubscriptionInfoDTO> getRskSubscriptionListByRsksn(Session session, long rsksn, String businessUnit,
                                                                      boolean canSendEmailOnly){
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<RskSubscriptionInfoDTO> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT " +
                "   RSK_SUBSCRIPTION_RELATION.RSKSN, \n"+
                "   RSK_SUBSCRIPTION_RELATION.SUBSCRIPTION_IDENT, \n"+
                "   RSK_SUBSCRIPTION_RELATION.loginid, \n"+
                "   AC_IDS.firstname, \n"+
                "   AC_IDS.lastname, \n"+
                "   AC_IDS_BUM.DEPT_NUM, \n"+
                "   G_DEPARTMENTS.DEPT_NAME, \n"+
                "   AC_IDS_BUM.PERSONNEL_TITLE, \n"+
                "   AC_IDS.phone, \n"+
                "   AC_IDS.PHONE_EXTENSION, \n"+
                "   AC_IDS.email, \n"+
                "   RSK_SUBSCRIPTION_RELATION.DATE_MODIFIED, \n"+
                "   RSK_SUBSCRIPTION_RELATION.WHO_MODIFIED, \n"+
                "   RSK_SUBSCRIPTION_RELATION.BUSINESS_UNIT, \n"+
                "   RSK_SUBSCRIPTION_RELATION.RSK_SUBSCRIPTION_RELATION_PK \n"+
                " FROM RSK_SUBSCRIPTION_RELATION RSK_SUBSCRIPTION_RELATION \n" +
                "   LEFT JOIN AC_IDS AC_IDS ON RSK_SUBSCRIPTION_RELATION.LOGINID = AC_IDS.LOGINID \n"+
                "   LEFT JOIN AC_IDS_BUM AC_IDS_BUM \n" +
                "       ON AC_IDS_BUM.LOGINID = AC_IDS.LOGINID \n" +
                "           AND AC_IDS_BUM.BUSINESS_UNIT = RSK_SUBSCRIPTION_RELATION.BUSINESS_UNIT \n" +
                "   LEFT JOIN G_DEPARTMENTS G_DEPARTMENTS ON AC_IDS_BUM.DEPT_NUM = G_DEPARTMENTS.DEPT_NUMBER \n"+
                " WHERE (RSK_SUBSCRIPTION_RELATION.BUSINESS_UNIT = :businessUnit) \n"+
                "       AND AC_IDS.R_STATUS = 'A' \n"+
                "       AND AC_IDS_BUM.ALLOW_BU_ACCESS = 'T' \n");

        if(rsksn > 0L){
            sql.append(" AND RSK_SUBSCRIPTION_RELATION.RSKSN = :rsksn");
        }

//        if(canSendEmailOnly){
//            sql.append(" AND AC_IDS.RECEIVE_RSK_EMAIL = 'T' ");
//        }

        NativeQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);

        if(rsksn > 0L){
            query.setParameter("rsksn", rsksn);
        }

        List<Object[]> queryResult = query.list();
        for(Object[] element : queryResult){
            response.add(new RskSubscriptionInfoDTO(element));
        }

        return response;
    }

    public FmeSubscriptionRelation getFmeSubscriptionRelationByFmeSnLoginId (String loginId, long fmesn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "fmesn", fmesn));
        return querySingle(FmeSubscriptionRelation.class, conditions);
    }

    public RskSubscriptionRelation getRskSubscriptionRelationByRskSnLoginId (String loginId, long rsksn, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "rsksn", rsksn));
        return querySingle(RskSubscriptionRelation.class, conditions);
    }
}

