// LINT_TAG 60B366E1CD04DB2F02891B2AE7D680DDF029739BB1381D7344448862070B94DE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDmItemMasterRel;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.GDmItemMasterRelResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author CSD5597
 */
@Repository(value = "GDmItemMasterDAO")
@Transactional
public class GDmItemMasterDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public GDmItemMasterRel getGDmItemMasterRel(long dmsn, String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "dmsn", dmsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        GDmItemMasterRel gDmItemMasterRel = querySingle(session, GDmItemMasterRel.class, conditions);

        return gDmItemMasterRel;
    }

    public Boolean deleteGDmItemMasterRel(GDmItemMasterRel gDmItemMasterRel) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.delete(gDmItemMasterRel);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public Boolean saveGDmItemMasterRel(GDmItemMasterRel gDmItemMasterRel) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(gDmItemMasterRel);
            tx.commit();
            session.close();
            isSuccess = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        return isSuccess;
    }

    public List<GDmItemMasterRelResponseDTO> getGDmItemMasterRelList(String businessUnit, long dmsn) {

        StringBuilder sql = new StringBuilder(2048); // need to do proper queris
        sql.append("SELECT R.DMSN, R.PART_NUMBER, R.BUSINESS_UNIT, R.WHO_MODIFIED, R.DATE_MODIFIED, R.DMSN_BUSINESS_UNIT, R.G_DM_ITEM_MASTER_REL_PK, "
                + "ITEM.PART_DESC, ITEM.DESIGN_AUTHORITY, ITEM.PART_CRITICALITY_CODE,\n"
                + "ITEM.PART_GROUP, ITEM.PART_BUYER, ITEM.PART_PLANNER, ITEM.COMM_REF_NUM\n"
                + "FROM G_DM_ITEM_MASTER_REL R, G_ITEM_MASTER ITEM\n"
                + "WHERE (R.PART_NUMBER = ITEM.PART_NUMBER)\n"
//                + "AND ITEM.BUSINESS_UNIT IN (:BU, :PBU)\n"
                + "AND R.DMSN = :DMSN\n"
                //+ "AND R.BUSINESS_UNIT IN (:BU, :PBU)\n"
                + "ORDER BY R.PART_NUMBER ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<GDmItemMasterRelResponseDTO> result = new ArrayList<>();
        query.setParameter("DMSN", dmsn);
       // query.setParameter("DMSN_BUSINESS_UNIT", businessUnit);
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            GDmItemMasterRelResponseDTO record = new GDmItemMasterRelResponseDTO(element);
            result.add(record);
        }
        return result;
    }
    
     public Boolean deleteGDmItemMastersRel(GDmItemMasterRel req) {
        Session session = sessionFactory.getCurrentSession();

        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM G_DM_ITEM_MASTER_REL \n"
                + "WHERE PART_NUMBER = :PART_NUMBER AND BUSINESS_UNIT = :BUSINESS_UNIT  AND DMSN = :DMSN ");
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("PART_NUMBER", req.getPartNumber());
        query.setParameter("BUSINESS_UNIT", req.getBusinessUnit());
        query.setParameter("DMSN", req.getDmsn());
        query.executeUpdate();
        return true;
    }
     
     public GItemMaster getValidPartNumber(String partNumber, List<String> businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        if (!StringHelper.isNullorEmpty(partNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        GItemMaster gContract = querySingle(session, GItemMaster.class, conditions);
        return gContract;
}
}