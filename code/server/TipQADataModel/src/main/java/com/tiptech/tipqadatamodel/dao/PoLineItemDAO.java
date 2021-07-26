// LINT_TAG A4DEE88B7488DF6DD941E3EEE1E4022B0F9FD1472063EDD3D1A9D2BF44EFDEDE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemAudit;
import com.tiptech.tipqadatamodel.dto.FindFormPoListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPoLineItemDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
/**
 *
 * @author rs
 */
@Repository(value = "PoLineItemDAO")
@Transactional
public class PoLineItemDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(PoLineItemDAO.class);
    
    public List<RiPoLineItemDTO> getPoNumberPerModule(List<String> buList, FindFormPoListRequestDTO req){
      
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
         sql.append("G_VENDOR.V_NAME, \n");
         sql.append("RI_PO_LINE_ITEM.SITE_CODE \n");
         sql.append("FROM RI_PO_LINE_ITEM \n");
         sql.append("LEFT JOIN G_ITEM_MASTER \n");
         sql.append(" ON (RI_PO_LINE_ITEM.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n");
         sql.append("AND (G_ITEM_MASTER.BUSINESS_UNIT IN ( :businessUnits ) ) \n");
         sql.append("LEFT JOIN G_VENDOR \n");
         sql.append("ON     (RI_PO_LINE_ITEM.SUPPLIER = G_VENDOR.V_NUMBER) \n");
         sql.append("AND (G_VENDOR.BUSINESS_UNIT IN ( :businessUnits ) ) \n");
         sql.append("WHERE RI_PO_LINE_ITEM.R_STATUS = 'A' \n");
         sql.append("AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN ( :businessUnits ) \n");

         if(!StringHelper.isNullorEmpty(req.getCommodityCode())){
             if(req.getCommodityCode().contains("%") || req.getCommodityCode().contains("_"))  {
                sql.append("  AND (G_ITEM_MASTER.COMM_REF_NUM LIKE :commodity) \n");
             } else {
                sql.append("  AND (G_ITEM_MASTER.COMM_REF_NUM = :commodity) \n");
             }
         }
         if(!StringHelper.isNullorEmpty(req.getPartGroup())){
             if(req.getPartGroup().contains("%") || req.getPartGroup().contains("_"))  {
                sql.append("  AND (G_ITEM_MASTER.PART_GROUP LIKE :partGroup) \n");
             } else {
                sql.append("  AND (G_ITEM_MASTER.PART_GROUP = :partGroup) \n");
             }
         }
         if(!StringHelper.isNullorEmpty(req.getPartNumber())){
             if(req.getPartNumber().contains("%") || req.getPartNumber().contains("_"))  {
                sql.append("  AND (RI_PO_LINE_ITEM.PART_NUMBER LIKE :partNumber) \n");
             } else {
                sql.append("  AND (RI_PO_LINE_ITEM.PART_NUMBER = :partNumber ) \n");
             }
         }
         if(!StringHelper.isNullorEmpty(req.getPoNumber())){
             if(req.getPoNumber().contains("%") || req.getPoNumber().contains("_"))  {
                sql.append("  AND (RI_PO_LINE_ITEM.PO_NUMBER LIKE :poNumber) \n");
             } else {
                sql.append("  AND (RI_PO_LINE_ITEM.PO_NUMBER = :poNumber) \n");
             }
         }
         if(!StringHelper.isNullorEmpty(req.getRouteCode())){
             if(req.getRouteCode().contains("%") || req.getRouteCode().contains("_"))  {
                sql.append("  AND (RI_PO_LINE_ITEM.ROUTE_CODE_SN LIKE :routeCode) \n");
             } else {
                sql.append("  AND (RI_PO_LINE_ITEM.ROUTE_CODE_SN = :routeCode) \n");
             }
         }
         if(!StringHelper.isNullorEmpty(req.getSupplier())){
             if(req.getSupplier().contains("%") || req.getSupplier().contains("_"))  {
                sql.append("  AND (RI_PO_LINE_ITEM.SUPPLIER LIKE :supplier) \n");
             } else {
                sql.append("  AND (RI_PO_LINE_ITEM.SUPPLIER = :supplier) \n");
             }
         }
         if(!isNull(req.getPoLineNumber()) && req.getPoLineNumber() != 0){
                sql.append("  AND (RI_PO_LINE_ITEM.PO_LINE = :LineNumber) \n");
            }
         if(!isNull(req.getReleaseNumber()) && req.getReleaseNumber() != 0){
                sql.append("  AND (RI_PO_LINE_ITEM.RELEASE_NUM = :releaseNum) \n");
            }
         if(!StringHelper.isNullorEmpty(req.getSiteCode())) {
             if(req.getSiteCode().contains("%") || req.getSiteCode().contains("_"))  {
                 sql.append("  AND (RI_PO_LINE_ITEM.SITE_CODE LIKE :siteCode) \n");
             } else {
                 sql.append("  AND (RI_PO_LINE_ITEM.SITE_CODE = :siteCode) \n");
             }
         }
         sql.append(" ORDER BY RI_PO_LINE_ITEM.PO_NUMBER ASC \n");
         
         Session session = sessionFactory.getCurrentSession();
         NativeQuery query = session.createNativeQuery(sql.toString());
         query.setParameterList( "businessUnits", buList );
         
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
         if(!StringHelper.isNullorEmpty(req.getSiteCode())) {
             query.setParameter("siteCode", req.getSiteCode());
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
             temp.setSiteCode((String) item[10]);
             response.add(temp);
         }
        
        return response;
    }
    
    public List<RiPoLineItem> getRiPoLineItemRecordsToProcess(String businessUnit, String transtat) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoLineItem.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("transtat", transtat));
        List<RiPoLineItem> poLineItemList = cr.list();
        return poLineItemList;
    }
    
    public List<RiCriteria> getRiCriteriaForPoLineItem(List<String> buList,
            RiPoLineItem poLineItem){
      
        List<RiCriteria> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(1048);
        sql.append("SELECT *\n"
                + "    FROM RI_CRITERIA\n"
                + "   WHERE     (   (PART_NUMBER = :PART_NUMBER )\n"
                + "              OR ( (PART_NUMBER IS NULL) OR (PART_NUMBER = '')))\n"
                + "         AND (   (PART_REVISION = :PART_REVISION )\n"
                + "              OR ( (PART_REVISION IS NULL) OR (PART_REVISION = '')))\n"
                + "         AND ( (SUPPLIER = :SUPPLIER ) OR ( (SUPPLIER IS NULL) OR (SUPPLIER = '')))\n"
                + "         AND (   (SITE_CODE = :SITE_CODE )\n"
                + "              OR ( (SITE_CODE IS NULL) OR (SITE_CODE = '')))\n"
                + "         AND (   (PO_NUMBER = :PO_NUMBER )\n"
                + "              OR ( (PO_NUMBER IS NULL) OR (PO_NUMBER = '')))\n"
                + "         AND ( (PO_LINE = :PO_LINE ) OR (PO_LINE IS NULL))\n"
                + "         AND (   (HOST_ORGANIZATION = :HOST_ORGANIZATION )\n"
                + "              OR ( (HOST_ORGANIZATION IS NULL) OR (HOST_ORGANIZATION = '')))\n"
                + "         AND ( (BUSINESS_UNIT IN :buList ))\n"
                + "         AND R_STATUS = 'A'");


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList( "buList", buList );
        query.setParameter( "PART_NUMBER", poLineItem.getPartNumber() );
        query.setParameter( "PART_REVISION", poLineItem.getPartRevision());
        query.setParameter( "SUPPLIER", poLineItem.getSupplier());
        query.setParameter( "SITE_CODE", poLineItem.getSiteCode());
        query.setParameter( "PO_NUMBER", poLineItem.getPoNumber());
        query.setParameter( "PO_LINE", poLineItem.getPoLine());
        query.setParameter( "HOST_ORGANIZATION", poLineItem.getHostOrganization());
        query.addEntity(RiCriteria.class);
        response = query.list();
        if (!isNull(response) && !response.isEmpty()) {
            response.stream().forEach(crit -> {
                try {
                    crit.setCharDimensionPropertiesString(StringHelper.clobToString(crit.getCharDimensionProperties()));
                    crit.setCharDimensionProperties(null);
                } catch (Exception e) {
                    logger.error("Exception occurred when preparing char dimension property string from clob.", e);
                }
            });
        }
        return response;
    }
    
    public void saveOrUpdateRiPoLineItem(RiPoLineItem poLineItem, String loginId) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        try {
            poLineItem.setDateModified(dateUtils.getCurrentDBDate());
            poLineItem.setWhoModified(loginId);
            poLineItem.setRevision(poLineItem.getRevision() + 1);
            RiPoLineItemAudit hist = new RiPoLineItemAudit();
            BeanUtils.copyProperties(poLineItem, hist);
            session.update(poLineItem);
            session.save(hist);
        } catch (Exception ex) {
            throw ex;
        }
    }
}
