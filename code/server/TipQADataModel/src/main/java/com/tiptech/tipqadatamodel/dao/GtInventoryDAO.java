// LINT_TAG 3BFE452305523250F13F3F102C8B8BBA68EA355550D067DDDEF0B91694605AE1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtInventory;
import com.tiptech.tipqadatamodel.domain.GtInventoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.assetInventoryDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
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
 * @author SriHarsha
 */
@Repository("GtInventoryDAO")
@Transactional
public class GtInventoryDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<GtInventory> getInventory(List<String> businessUnit, GtInventoryRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtInventory.class);

        if (!isNullorEmpty(req.getItemNumber())) {
            if (req.getItemNumber().contains("%") || req.getItemNumber().contains("_")) {
                cr.add(Restrictions.like("itemNumber", req.getItemNumber()));
            } else {
                cr.add(Restrictions.eq("itemNumber", req.getItemNumber()));
            }
        }

        if (!isNullorEmpty(req.getStockRoom())) {
            if (req.getStockRoom().contains("%") || req.getStockRoom().contains("_")) {
                cr.add(Restrictions.like("stockRoom", req.getStockRoom()));
            } else {
                cr.add(Restrictions.eq("stockRoom", req.getStockRoom()));
            }
        }

        if (!isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                cr.add(Restrictions.like("gtype", req.getGtype()));
            } else {
                cr.add(Restrictions.eq("gtype", req.getGtype()));
            }
        }
        cr.add(Restrictions.in("businessUnit", businessUnit));
        List<GtInventory> list = cr.list();
        return list;
    }

    public GtInventory getInventory(String itemNumber, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtInventory.class);
        cr.add(Restrictions.eq("itemNumber", itemNumber));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        GtInventory response = (GtInventory) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateInventory(GtInventory gtInventory, boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                session.save(gtInventory);
            } else {
                session.update(gtInventory);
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

    public List<assetInventoryDTO> getAssetInventoryList(List<String> businessUnit, GtInventoryRequestDTO req, int limit){
        StringBuilder sql = new StringBuilder(4096);
        List<assetInventoryDTO> response = new ArrayList<>();
        sql.append("SELECT 'T' UPDATE_RECORD, \n"
                + " M.TOOL_NUM, \n"
                + " M.TOOL_NUM_REV, \n"
                + " M.GT_STATUS_CODE, \n"
                + " M.V_NUMBER, \n"
                + " M.LOCATION, \n"
                + " M.INV_REF_DOC, \n"
                + " M.INV_POST_DATE, \n"
                + " M.INV_REF_DOC_DATE, \n"
                + " M.INV_DATE, \n"
                + " M.TEST_STATION_NUM, \n"
                + " M.TOOL_NUM_DESC, \n"
                + " M.LOCATION_CODE, \n"
                + " M.BUSINESS_UNIT, \n"
                + " M.STOCK_ROOM, \n"
                + " M.GTYPE, \n"
                + " M.INV_LAST_ACCOUNTED \n");
        if(("E").equals(req.getToolOptions())){
            sql.append(", T.TOOL_NUM_STATUS, \n"
                    + " T.OUT_EMPLOYEE \n"
                    + " FROM GT_MASTER M, GT_TOOL_USE T \n");
            sql.append(" WHERE M.TOOL_NUM = T.TOOL_NUM \n"
                + " AND M.BUSINESS_UNIT = T.BUSINESS_UNIT \n");
        }
        if(("S").equals(req.getToolOptions())){
            sql.append(", T.V_NUMBER v_number_Inv, \n"
                    + " T.TOOL_NUM_STATUS, \n"
                    + " T.OUT_EMPLOYEE, \n"
                    + " T.SITE_CODE \n"
                    + " FROM GT_MASTER M, GT_VEND_USE T \n");
            sql.append(" WHERE M.TOOL_NUM = T.TOOL_NUM \n"
                + " AND M.BUSINESS_UNIT = T.BUSINESS_UNIT \n");
        }
        if(("N").equals(req.getToolOptions())){
            sql.append(" FROM GT_MASTER M \n");
            sql.append(" WHERE 1=1\n");
        }
        sql.append(" AND M.GTYPE = :gtype \n"
                + " AND M.STOCK_ROOM = :stockRoom \n"
                + " AND M.BUSINESS_UNIT IN (:businessUnit) \n"
                + " AND M.R_STATUS = 'A' \n");

        if(("S").equals(req.getToolOptions()) || ("E").equals(req.getToolOptions())){
            sql.append(" AND T.TOOL_NUM_STATUS = 'O' \n");
        }

        if(!isNullorEmpty(req.getOutEmployee())){
            if(req.getOutEmployee().contains("%") || req.getOutEmployee().contains("_")){
                sql.append("  AND T.OUT_EMPLOYEE like :outEmployee \n" );
            }
            else{
                sql.append(" AND T.OUT_EMPLOYEE = :outEmployee \n" );
            }
        }

        if(!isNullorEmpty(req.getItemNumber())){
            if(req.getItemNumber().contains("%") || req.getItemNumber().contains("_")){
                sql.append("  AND M.TOOL_NUM like :itemNumber \n" );
            }
            else{
                sql.append(" AND M.TOOL_NUM = :itemNumber \n" );
            }
        }

        if(req.getDateOfInventory() != null){
            sql.append(" AND M.INV_DATE > :dateOfInventory \n" );
        }
        
        if(req.getDateOfInventoryTo() != null){
            sql.append(" AND M.INV_DATE < :dateOfInventoryTo \n" );
        }

        if(!isNullorEmpty(req.getSupplier())){
            if(req.getSupplier().contains("%") || req.getSupplier().contains("_")){
                sql.append("  AND T.V_NUMBER like :supplier \n" );
            }
            else{
                sql.append(" AND T.V_NUMBER = :supplier \n" );
            }
        }

        if(!isNullorEmpty(req.getStockRoomLocation())){
            if(req.getStockRoomLocation().contains("%") || req.getStockRoomLocation().contains("_")){
                sql.append("  AND M.LOCATION like :stockRoomLocation \n" );
            }
            else{
                sql.append(" AND M.LOCATION = :stockRoomLocation \n" );
            }
        }

        sql.append(" ORDER BY M.TOOL_NUM ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("gtype", req.getGtype());
        query.setParameter("stockRoom", req.getStockRoom());
        query.setParameterList("businessUnit", businessUnit);

        if(!isNullorEmpty(req.getOutEmployee())){
            query.setParameter("outEmployee", req.getOutEmployee());
        }

        if(!isNullorEmpty(req.getItemNumber())){
            query.setParameter("itemNumber", req.getItemNumber());
        }

        if(req.getDateOfInventory() != null){
            query.setParameter("dateOfInventory", req.getDateOfInventory());
        }
        
        if(req.getDateOfInventoryTo() != null){
            query.setParameter("dateOfInventoryTo", req.getDateOfInventoryTo());
        }

        if(!isNullorEmpty(req.getSupplier())){
            query.setParameter("supplier", req.getSupplier());
        }

        if(!isNullorEmpty(req.getStockRoomLocation())){
            query.setParameter("stockRoomLocation", req.getStockRoomLocation());
        }
        if (limit > 0) {
            query.setMaxResults(limit);
        }

        List<Object[]> queryResponse = query.list();
        for (Object item[] : queryResponse) {
            assetInventoryDTO asset = new assetInventoryDTO(item, req.getToolOptions());
            response.add(asset);
        }
        return response;
    }
}
