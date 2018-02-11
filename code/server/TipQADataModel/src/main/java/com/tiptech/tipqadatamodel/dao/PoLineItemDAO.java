/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.dto.FindFormPoListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPoLineItemDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
/**
 *
 * @author rs
 */
@Repository(value = "PoLineItemDAO")
@Transactional
public class PoLineItemDAO extends BaseDAO{
    
    public List<RiPoLineItemDTO> getPoNumberPerModule(List<String> businessUnit, FindFormPoListRequestDTO req){
      
        List<RiPoLineItemDTO> response = new ArrayList<>();
         StringBuilder sql = new StringBuilder(512);
         sql.append("SELECT RI_PO_LINE_ITEM.PO_NUMBER, \n");
         sql.append("RI_PO_LINE_ITEM.RELEASE_NUM, \n");
         sql.append("RI_PO_LINE_ITEM.PO_LINE, \n");
         sql.append("RI_PO_LINE_ITEM.PART_NUMBER, \n");
         sql.append("RI_PO_LINE_ITEM.SUPPLIER, \n");
         sql.append("RI_PO_LINE_ITEM.ROUTE_CODE_SN, \n");
         sql.append("RI_PO_LINE_ITEM.BUSINESS_UNIT, \n");
         sql.append("G_ITEM_MASTER.COMM_REF_NUM, \n");
         sql.append("G_ITEM_MASTER.PART_GROUP, \n");
         sql.append("G_VENDOR.V_NAME \n");
         sql.append("FROM RI_PO_LINE_ITEM \n");
         sql.append("LEFT JOIN G_ITEM_MASTER \n");
         sql.append(" ON (RI_PO_LINE_ITEM.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n");
         sql.append("AND (G_ITEM_MASTER.BUSINESS_UNIT IN ('ORA', 'MBU')) \n");
         sql.append("LEFT JOIN G_VENDOR \n");
         sql.append("ON     (RI_PO_LINE_ITEM.SUPPLIER = G_VENDOR.V_NUMBER) \n");
         sql.append("AND (G_VENDOR.BUSINESS_UNIT IN ('ORA', 'MBU')) \n");
         sql.append("WHERE RI_PO_LINE_ITEM.R_STATUS = 'A' \n");
         sql.append("AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN (:businessUnits) \n");

         if(!StringHelper.isNullorEmpty(req.getCommodityCode())){
                sql.append("  AND (G_ITEM_MASTER.COMM_REF_NUMBER = :commodity) \n");
            }
         if(!StringHelper.isNullorEmpty(req.getPartGroup())){
                sql.append("  AND (G_ITEM_MASTER.PART_GROUP = :partGroup) \n");
            }
         if(!StringHelper.isNullorEmpty(req.getPartNumber())){
                sql.append("  AND (RI_PO_LINE_ITEM.PART_NUMBER = :partNumber ) \n");
            }
         if(!StringHelper.isNullorEmpty(req.getPoNumber())){
                sql.append("  AND (RI_PO_LINE_ITEM.PO_NUMBER = :poNumber) \n");
            }
         if(!StringHelper.isNullorEmpty(req.getRouteCode())){
                sql.append("  AND (RI_PO_LINE_ITEM.ROUTE_CODE_SN = :routeCode) \n");
            }
         if(!StringHelper.isNullorEmpty(req.getSupplier())){
                sql.append("  AND (RI_PO_LINE_ITEM.SUPPLIER = :supplier) \n");
            }
         if(!isNull(req.getPoLineNumber()) && req.getPoLineNumber() != 0){
                sql.append("  AND (RI_PO_LINE_ITEM.PO_LINE = :LineNumber) \n");
            }
         if(!isNull(req.getReleaseNumber()) && req.getReleaseNumber() != 0){
                sql.append("  AND (RI_PO_LINE_ITEM.RELEASE_NUM = :releaseNum) \n");
            }
         
         Session session = sessionFactory.getCurrentSession();
         SQLQuery query = session.createSQLQuery(sql.toString());
         query.setParameterList("businessUnits", businessUnit);
         
         if(!StringHelper.isNullorEmpty(req.getCommodityCode())){
                query.setParameter("commodity", req.getCommodityCode());
            }
         if(!StringHelper.isNullorEmpty(req.getPartGroup())){
                query.setParameter("partGroup", req.getPartGroup());
            }
         if(!StringHelper.isNullorEmpty(req.getPartNumber())){
                query.setParameter("partNumber", req.getPartNumber());
            }
         if(!StringHelper.isNullorEmpty(req.getPoNumber())){
                query.setParameter("poNumber", req.getPoNumber());
            }
         if(!StringHelper.isNullorEmpty(req.getRouteCode())){
                query.setParameter("routeCode", req.getRouteCode());
            }
         if(!StringHelper.isNullorEmpty(req.getSupplier())){
                query.setParameter("supplier", req.getSupplier());
            }
         if(!isNull(req.getPoLineNumber()) && req.getPoLineNumber() != 0){
                query.setParameter("LineNumber", req.getPoLineNumber());
            }
         if(!isNull(req.getReleaseNumber()) && req.getReleaseNumber() != 0){
                query.setParameter("releaseNum", req.getReleaseNumber());
            }
         
         List<Object[]> queryResponse = query.list();
         
         for (Object item[] : queryResponse) {
             RiPoLineItemDTO temp = new RiPoLineItemDTO();
             temp.setPoNumber((String) item[0]);
             temp.setReleaseNum(((Number) item[1]).longValue());
             temp.setPoLine(((Number) item[2]).longValue());
             temp.setPartNumber((String) item[3]);
             temp.setSupplier((String) item[4]);
             temp.setRouteCode((String) item[5]);
             temp.setBusinessUnit((String) item[6]);
             temp.setCommodity((String) item[7]);
             temp.setPartGroup((String) item[8]);
             response.add(temp);
         }
        
        return response;
    }
    
}
