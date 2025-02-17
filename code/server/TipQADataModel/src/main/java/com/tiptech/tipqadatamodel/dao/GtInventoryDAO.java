// LINT_TAG 62992596C6BA7DCEED6C5C81B79DA059C803D86858EDCA4E2FA648B294B1FA76
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtInventory;
import com.tiptech.tipqadatamodel.domain.GtInventoryRequestDTO;
import com.tiptech.tipqadatamodel.domain.GtInventoryTrans;
import com.tiptech.tipqadatamodel.dto.assetInventoryDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author SriHarsha
 */
@Repository("GtInventoryDAO")
@Transactional
public class GtInventoryDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<GtInventory> getConsumableInventoryList(String itemNumber, String location, Long reorder, Long qtyOnHand, Date lastActivity, Long reorderQty, String unitOfMeasure,
                                                        BigDecimal cost, BigDecimal extendedCost, String RStatus, boolean qtyOnHandGreaterThanZero, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (!isNullorEmpty(itemNumber)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "itemNumber", itemNumber));
        }
        if (!isNullorEmpty(location)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "location", location));
        }
        if (!isNull(reorder)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "reorder", reorder));
        }
        if (qtyOnHandGreaterThanZero) {
            conditions.add(new QueryCondition(ConditionType.GT, "qtyOnHand", 0));
        } else if (!isNull(qtyOnHand)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "qtyOnHand", qtyOnHand));
        }
        if (!isNull(lastActivity)) {
            conditions.add(new QueryCondition(ConditionType.GE, "lastActivity", lastActivity));
            conditions.add(new QueryCondition(ConditionType.LT, "lastActivity", DateUtils.addDay(lastActivity, 1) ));
        }
        if (!isNull(reorderQty)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "reorderQty", reorderQty));
        }
        if (!isNullorEmpty(unitOfMeasure)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "unitOfMeasure", unitOfMeasure));
        }
        if (!isNull(cost)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "cost", cost));
        }
        if (!isNull(extendedCost)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "extendedCost", extendedCost));
        }
        if (!isNullorEmpty(RStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GtInventory.class, conditions);
    }

    public List<GtInventoryTrans> getViewConsumableTransactionsList(String itemNumber, Date transDate, Long transQty, String unitOfMeasure, String transBy, String workOrder,
                                                                    BigDecimal cost, BigDecimal extendedCost, String transStatus, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        if (!isNullorEmpty(itemNumber)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "itemNumber", itemNumber));
        }
        if (!isNull(transDate)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "transDate", transDate));
        }
        if (!isNull(transQty)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "transQty", transQty));
        }
        if (!isNullorEmpty(unitOfMeasure)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "unitOfMeasure", unitOfMeasure));
        }
        if (!isNullorEmpty(transBy)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "transBy", transBy));
        }
        if (!isNullorEmpty(workOrder)) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "workOrder", workOrder));
        }
        if (!isNull(cost)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "cost", cost));
        }
        if (!isNull(extendedCost)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "extendedCost", extendedCost));
        }
        if (!isNullorEmpty(transStatus)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "transStatus", transStatus));
        }
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GtInventoryTrans.class, conditions);
    }

    public GtInventory getConsumableInventoryByItemNumber(String itemNumber, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "itemNumber", itemNumber));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return querySingle(GtInventory.class, conditions);
    }

    public List<GtInventory> getConsumableInventoryListByItemNumbers(List<String> itemNumberList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "itemNumber", itemNumberList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GtInventory.class, conditions);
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

        StringBuilder updatedSql = getLatestRevAssetInventoryListQuery(sql);
        updatedSql.append(" ORDER BY TOOL_NUM ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(updatedSql.toString());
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
        for (Object[] item : queryResponse) {
            assetInventoryDTO asset = new assetInventoryDTO(item, req.getToolOptions());
            response.add(asset);
        }
        return response;
    }

    private StringBuilder getLatestRevAssetInventoryListQuery(StringBuilder sql) {
        String partitionColsQuery = "TOOL_NUM, BUSINESS_UNIT";
        String sortColsQuery = "ORDER BY TOOL_NUM_REV DESC";

        return getSqlForUniqeResByPartition(sql, partitionColsQuery, sortColsQuery);
    }
}
