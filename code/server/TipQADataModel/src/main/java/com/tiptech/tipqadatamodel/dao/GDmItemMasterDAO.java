/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GDmItemMasterRel;
import com.tiptech.tipqadatamodel.dto.GDmItemMasterRelResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author CSD5597
 */
@Repository(value = "GDmItemMasterDAO")
@Transactional
public class GDmItemMasterDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public GDmItemMasterRel getGDmItemMasterRel(long dmsn, String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GDmItemMasterRel.class);
        cr.add(Restrictions.eq("dmsn", dmsn));
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        GDmItemMasterRel gDmItemMasterRel = (GDmItemMasterRel) cr.uniqueResult();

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
        sql.append("SELECT GDIM.G_DM_ITEM_MASTER_REL_PK,GDIM.DMSN,GDIM.PART_NUMBER,GDIM.BUSINESS_UNIT,GDIM.WHO_MODIFIED,GDIM.DATE_MODIFIED,GDIM.DMSN_BUSINESS_UNIT  FROM G_DM_ITEM_MASTER_REL GDIM,G_VENDOR GV WHERE GDMV.SUPPLIER=GV.VNumber AND GDMV.DMSN=:DMSN AND GDMV.DMSN_BUSINESS_UNIT=:DMSN_BUSINESS_UNIT ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        List<GDmItemMasterRelResponseDTO> result = new ArrayList<>();
        query.setParameter("DMSN", dmsn);
        query.setParameter("DMSN_BUSINESS_UNIT", businessUnit);
        List<Object[]> resultList = query.list();
        for (Object[] element : resultList) {
            GDmItemMasterRelResponseDTO record = new GDmItemMasterRelResponseDTO(element);
            result.add(record);
        }
        return result;
    }
}
