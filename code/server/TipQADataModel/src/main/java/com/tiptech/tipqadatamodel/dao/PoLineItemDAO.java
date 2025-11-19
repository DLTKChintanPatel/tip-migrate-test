// LINT_TAG E7AF3074AFEA4C5C5E5F2487DF4AB73FDB3DB5339A1C6E80757B5D31E0FBFA35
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
import com.tiptech.tipqadatamodel.dto.ParameterizedFilter;
import com.tiptech.tipqadatamodel.dto.RiPoLineItemDTO;
import com.tiptech.tipqadatamodel.enums.PoNumberFindFormColumns;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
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
    
    @Autowired
    PaginationUtilDAO paginationUtilDAO;
    final static Logger logger = LogManager.getLogger(PoLineItemDAO.class);
    
    /**
     * Generates composite key expression for PO line items
     * Always returns poNumber|releaseNum|poLine since PO requires all three components
     * @return SQL expression for composite key
     */
    private String getCompositeKeyExpression() {
        List<String> pkList = new ArrayList<>();
        pkList.add("RI_PO_LINE_ITEM.PO_NUMBER");
        pkList.add("CAST(RI_PO_LINE_ITEM.RELEASE_NUM AS VARCHAR(50))");
        pkList.add("CAST(RI_PO_LINE_ITEM.PO_LINE AS VARCHAR(50))");
        return getNestedConcatString(pkList, "'|'").toString();
    }
    
    public Map<Long, List<RiPoLineItemDTO>> getPoNumberPerModuleWithPagination(List<String> buList, FindFormPoListRequestDTO req, boolean activeBySiteCode) {
        Map<Long, List<RiPoLineItemDTO>> resultMap = new HashMap<>();
        List<RiPoLineItemDTO> response = new ArrayList<>();
        
        // Extract pagination parameters from loadOptions
        Long skipRows = 0L;
        Long takeRows = 0L;
        ArrayList<Pair<String, String>> sortOptions = new ArrayList<>();
        String filterString = "";
        Map<String, Object> filterParams = new HashMap<>();
        String lockString = "";
        String currentDate = "";
        
        // Process loadOptions for pagination, sorting, and filtering
        if (req.getLoadOptions() != null && !req.getLoadOptions().isEmpty()) {
            if (req.getLoadOptions().containsKey("take") && req.getLoadOptions().get("take") != null) {
                takeRows = Long.parseLong(req.getLoadOptions().get("take"));
            }
            if (req.getLoadOptions().containsKey("skip") && req.getLoadOptions().get("skip") != null) {
                skipRows = Long.parseLong(req.getLoadOptions().get("skip"));
            }
            
            // Handle sorting
            if (req.getLoadOptions().containsKey("sort")) {
                sortOptions = paginationUtilDAO.getSortOptions(req.getLoadOptions().get("sort"));
            }
            
            // Handle filtering
            if (req.getLoadOptions().containsKey("filter")) {
                Map<String, Map<String, String>> result = PoNumberFindFormColumns.toMap();
                ParameterizedFilter filterCriteria = paginationUtilDAO.getFilterStringWithParameters(req.getLoadOptions().get("filter"), result);
                filterString = filterCriteria.getFilterString();
                filterParams = filterCriteria.getParameters();
                filterString = filterString.replace("#compositeKey", getCompositeKeyExpression());
                // Do not replace table names here as they are referenced directly in the CTE
            }
        }
        
        // Set database-specific settings
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            lockString = "WITH (NOLOCK)";
            currentDate = "GETDATE()";
        } else {
            lockString = "";
            currentDate = "SYSDATE";
        }
        
        // Begin constructing the SQL query with CTE (Common Table Expression) for better SQL structure
        StringBuilder sql = new StringBuilder(2048);
        
        // Main query with CTE
        sql.append("WITH PO AS (\n");
        sql.append("    SELECT\n");
        sql.append("        RI_PO_LINE_ITEM.PO_NUMBER,\n");
        sql.append("        RI_PO_LINE_ITEM.RELEASE_NUM,\n");
        sql.append("        RI_PO_LINE_ITEM.PO_LINE,\n");
        sql.append("        RI_PO_LINE_ITEM.PART_NUMBER,\n");
        sql.append("        RI_PO_LINE_ITEM.SUPPLIER,\n");
        sql.append("        RI_PO_LINE_ITEM.ROUTE_CODE_SN,\n");
        sql.append("        RI_PO_LINE_ITEM.BUSINESS_UNIT,\n");
        sql.append("        G_ITEM_MASTER.COMM_REF_NUM,\n");
        sql.append("        G_ITEM_MASTER.PART_GROUP,\n");
        sql.append("        G_VENDOR.V_NAME,\n");
        sql.append("        RI_PO_LINE_ITEM.SITE_CODE,\n");
        sql.append("        RI_PO_LINE_ITEM.PART_REVISION,\n");
        sql.append("        ").append(getCompositeKeyExpression()).append(" AS compositeKey\n");
        sql.append("    FROM RI_PO_LINE_ITEM ").append(lockString).append("\n");
        sql.append("    LEFT JOIN G_ITEM_MASTER ").append(lockString).append("\n");
        sql.append("        ON (RI_PO_LINE_ITEM.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n");
        sql.append("        AND (G_ITEM_MASTER.BUSINESS_UNIT IN ( :businessUnits ) )\n");
        sql.append("    LEFT JOIN G_VENDOR ").append(lockString).append("\n");
        sql.append("        ON (RI_PO_LINE_ITEM.SUPPLIER = G_VENDOR.V_NUMBER)\n");
        sql.append("        AND (G_VENDOR.BUSINESS_UNIT IN ( :businessUnits ) )\n");
        sql.append("    WHERE RI_PO_LINE_ITEM.R_STATUS = 'A'\n");
        sql.append("    AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN ( :businessUnits )\n");
        
        // Add filter conditions
        if (!StringHelper.isNullorEmpty(filterString)) {
            sql.append("    AND ").append(filterString).append("\n");
        } else {
            // Add traditional filtering conditions if no dynamic filter
            if (!StringHelper.isNullorEmpty(req.getCommodityCode())) {
                if (req.getCommodityCode().contains("%") || req.getCommodityCode().contains("_")) {
                    sql.append("    AND (G_ITEM_MASTER.COMM_REF_NUM LIKE :commodity)\n");
                } else {
                    sql.append("    AND (G_ITEM_MASTER.COMM_REF_NUM = :commodity)\n");
                }
            }
            if (!StringHelper.isNullorEmpty(req.getPartGroup())) {
                if (req.getPartGroup().contains("%") || req.getPartGroup().contains("_")) {
                    sql.append("    AND (G_ITEM_MASTER.PART_GROUP LIKE :partGroup)\n");
                } else {
                    sql.append("    AND (G_ITEM_MASTER.PART_GROUP = :partGroup)\n");
                }
            }
            if (!StringHelper.isNullorEmpty(req.getPartNumber())) {
                if (req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) {
                    sql.append("    AND (RI_PO_LINE_ITEM.PART_NUMBER LIKE :partNumber)\n");
                } else {
                    sql.append("    AND (RI_PO_LINE_ITEM.PART_NUMBER = :partNumber)\n");
                }
            }
            if (!StringHelper.isNullorEmpty(req.getPoNumber())) {
                if (req.getPoNumber().contains("%") || req.getPoNumber().contains("_")) {
                    sql.append("    AND (RI_PO_LINE_ITEM.PO_NUMBER LIKE :poNumber)\n");
                } else {
                    sql.append("    AND (RI_PO_LINE_ITEM.PO_NUMBER = :poNumber)\n");
                }
            }
            if (!StringHelper.isNullorEmpty(req.getRouteCode())) {
                if (req.getRouteCode().contains("%") || req.getRouteCode().contains("_")) {
                    sql.append("    AND (RI_PO_LINE_ITEM.ROUTE_CODE_SN LIKE :routeCode)\n");
                } else {
                    sql.append("    AND (RI_PO_LINE_ITEM.ROUTE_CODE_SN = :routeCode)\n");
                }
            }
            if (!StringHelper.isNullorEmpty(req.getSupplier())) {
                if (req.getSupplier().contains("%") || req.getSupplier().contains("_")) {
                    sql.append("    AND (RI_PO_LINE_ITEM.SUPPLIER LIKE :supplier)\n");
                } else {
                    sql.append("    AND (RI_PO_LINE_ITEM.SUPPLIER = :supplier)\n");
                }
            }
            if (!isNull(req.getPoLineNumber()) && req.getPoLineNumber() != 0) {
                sql.append("    AND (RI_PO_LINE_ITEM.PO_LINE = :LineNumber)\n");
            }
            if (!isNull(req.getReleaseNumber()) && req.getReleaseNumber() != 0) {
                sql.append("    AND (RI_PO_LINE_ITEM.RELEASE_NUM = :releaseNum)\n");
            }
            if (!StringHelper.isNullorEmpty(req.getSiteCode())) {
                if (req.getSiteCode().contains("%") || req.getSiteCode().contains("_")) {
                    sql.append("    AND (RI_PO_LINE_ITEM.SITE_CODE LIKE :siteCode)\n");
                } else {
                    sql.append("    AND (RI_PO_LINE_ITEM.SITE_CODE = :siteCode)\n");
                }
            }
        }
        
        // Add supplier restriction
        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "RI_PO_LINE_ITEM", "SUPPLIER", "SITE_CODE", activeBySiteCode));
        sql.append("),\n");
        
        // Add pagination result query with count
        sql.append("PR AS (\n");
        sql.append("    SELECT\n");
        sql.append("        PO.*,\n");
        sql.append("        COUNT(*) OVER() AS TOTAL_COUNT\n");
        sql.append("    FROM PO\n");
        sql.append(")\n");
        
        // Final select from the pagination result
        sql.append("SELECT * FROM PR");
        
        // Add ORDER BY to the final SELECT (like ItemDAO does), not in the CTE
        // This avoids SQL Server's requirement for OFFSET/FETCH with ORDER BY in CTEs
        if (!sortOptions.isEmpty()) {
            sql.append(" ORDER BY ");
            for (int i = 0; i < sortOptions.size(); i++) {
                Pair<String, String> sortOption = sortOptions.get(i);
                String sortSelector = sortOption.getLeft();
                String sortOrder = sortOption.getRight();
                
                if (i > 0) {
                    sql.append(", ");
                }
                
                // Map the DevExtreme grid column names to actual DB column names
                Map<String, String> columnInfo = PoNumberFindFormColumns.getMappedColumn(sortSelector);
                if (columnInfo != null) {
                    // Use the actual DB column name for sorting
                    String columnName = columnInfo.get("columnName1");
                    String columnExpression = "PR." + columnName;
                    
                    // Bug 2441819: Apply case-insensitive sorting for string columns when dataType is available
                    if ("string".equals(columnInfo.get("dataType"))) {
                        // Handle NULL values properly in case-insensitive sorting
                        columnExpression = "UPPER(COALESCE(" + columnExpression + ", ''))";
                    }
                    
                    sql.append(columnExpression).append(" ").append(sortOrder);
                    
                    // Add Oracle-specific NULL handling to match SQL Server behavior
                    if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                        if ("ASC".equalsIgnoreCase(sortOrder)) {
                            sql.append(" NULLS FIRST");  // Blanks first in ascending
                        } else {
                            sql.append(" NULLS LAST");   // Blanks last in descending  
                        }
                    }
                } else {
                    // If no mapping found, fallback to a safe default with case-insensitive sorting
                    sql.append("UPPER(COALESCE(PR.PO_NUMBER, ''))").append(" ").append(sortOrder);
                    
                    // Add Oracle-specific NULL handling to match SQL Server behavior
                    if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                        if ("ASC".equalsIgnoreCase(sortOrder)) {
                            sql.append(" NULLS FIRST");  // Blanks first in ascending
                        } else {
                            sql.append(" NULLS LAST");   // Blanks last in descending  
                        }
                    }
                }
            }
        } else {
            // Default sorting with case-insensitive support (Bug 2441819)
            sql.append(" ORDER BY UPPER(COALESCE(PR.PO_NUMBER, '')) ASC");
        }
        
        // Add pagination at the end of the query (not in the CTE)
        if (!req.getExportingData() && takeRows > 0) {
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" OFFSET ").append(skipRows).append(" ROWS");
                sql.append(" FETCH NEXT ").append(takeRows).append(" ROWS ONLY");
            } else if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                // For Oracle 12c and later
                sql.append(" OFFSET ").append(skipRows).append(" ROWS");
                sql.append(" FETCH NEXT ").append(takeRows).append(" ROWS ONLY");
            } else {
                // For MySQL/MariaDB style databases
                sql.append(" LIMIT ").append(skipRows).append(", ").append(takeRows);
            }
        }
        
        // Execute the query
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnits", buList);
        
        // Set query parameters (if not using dynamic filtering)
        if (StringHelper.isNullorEmpty(filterString)) {
            if (!StringHelper.isNullorEmpty(req.getCommodityCode())) {
                query.setParameter("commodity", req.getCommodityCode());
            }
            if (!StringHelper.isNullorEmpty(req.getPartGroup())) {
                query.setParameter("partGroup", req.getPartGroup());
            }
            if (!StringHelper.isNullorEmpty(req.getPartNumber())) {
                query.setParameter("partNumber", req.getPartNumber());
            }
            if (!StringHelper.isNullorEmpty(req.getPoNumber())) {
                query.setParameter("poNumber", req.getPoNumber());
            }
            if (!StringHelper.isNullorEmpty(req.getRouteCode())) {
                query.setParameter("routeCode", req.getRouteCode());
            }
            if (!StringHelper.isNullorEmpty(req.getSupplier())) {
                query.setParameter("supplier", req.getSupplier());
            }
            if (!isNull(req.getPoLineNumber()) && req.getPoLineNumber() != 0) {
                query.setParameter("LineNumber", req.getPoLineNumber());
            }
            if (!isNull(req.getReleaseNumber()) && req.getReleaseNumber() != 0) {
                query.setParameter("releaseNum", req.getReleaseNumber());
            }
            if (!StringHelper.isNullorEmpty(req.getSiteCode())) {
                query.setParameter("siteCode", req.getSiteCode());
            }
        }

        for (Map.Entry<String, Object> entry : filterParams.entrySet()) {
            query.setParameter(entry.getKey(), entry.getValue());
        }

        // Process query results
        List<Object[]> queryResponse = query.list();
        Long totalCount = 0L;
        
        for (Object[] item : queryResponse) {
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
            temp.setPartRevision((String) item[11]);
            temp.setCompositeKey((String) item[12]);
            
            // Get total count from the last column
            if (totalCount == 0 && item.length > 13) {
                totalCount = ((Number) item[13]).longValue();
            }
            
            response.add(temp);
        }
        
        resultMap.put(totalCount, response);
        return resultMap;
    }
    
    public List<RiPoLineItemDTO> getPoNumberPerModule(List<String> buList, FindFormPoListRequestDTO req, boolean activeBySiteCode){
      
        List<RiPoLineItemDTO> response = new ArrayList<>();
         StringBuilder sql = new StringBuilder(512);
         sql.append("SELECT DISTINCT RI_PO_LINE_ITEM.PO_NUMBER, \n");
         sql.append("RI_PO_LINE_ITEM.RELEASE_NUM, \n");
         sql.append("RI_PO_LINE_ITEM.PO_LINE, \n");
         sql.append("RI_PO_LINE_ITEM.PART_NUMBER, \n");
         sql.append("RI_PO_LINE_ITEM.SUPPLIER, \n");
         sql.append("RI_PO_LINE_ITEM.ROUTE_CODE_SN, \n");
         sql.append("RI_PO_LINE_ITEM.BUSINESS_UNIT, \n");
         sql.append("G_ITEM_MASTER.COMM_REF_NUM, \n");
         sql.append("G_ITEM_MASTER.PART_GROUP, \n");
         sql.append("G_VENDOR.V_NAME, \n");
         sql.append("RI_PO_LINE_ITEM.SITE_CODE, \n");
        sql.append("RI_PO_LINE_ITEM.PART_REVISION \n");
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
         sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "RI_PO_LINE_ITEM", "SUPPLIER", "SITE_CODE", activeBySiteCode));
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
             temp.setPartRevision((String) item[11]);
             response.add(temp);
         }
        
        return response;
    }
    
    /*
     * This method has been replaced by the improved implementation at the top of this class
     * which uses CTEs (Common Table Expressions) for better performance and maintainability.
     * This older implementation is kept for reference but should not be used.
     */
    @Deprecated
    private Map<Long, List<RiPoLineItemDTO>> getPoNumberPerModuleWithPaginationLegacy(List<String> buList, FindFormPoListRequestDTO req, boolean activeBySiteCode){
        
        Map<Long, List<RiPoLineItemDTO>> resultMap = new HashMap<>();
        List<RiPoLineItemDTO> response = new ArrayList<>();
        
        // First build the count query to get total records
        StringBuilder countSql = new StringBuilder(512);
        countSql.append("SELECT COUNT(DISTINCT RI_PO_LINE_ITEM.PO_NUMBER) \n");
        countSql.append("FROM RI_PO_LINE_ITEM \n");
        countSql.append("LEFT JOIN G_ITEM_MASTER \n");
        countSql.append(" ON (RI_PO_LINE_ITEM.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n");
        countSql.append("AND (G_ITEM_MASTER.BUSINESS_UNIT IN ( :businessUnits ) ) \n");
        countSql.append("LEFT JOIN G_VENDOR \n");
        countSql.append("ON     (RI_PO_LINE_ITEM.SUPPLIER = G_VENDOR.V_NUMBER) \n");
        countSql.append("AND (G_VENDOR.BUSINESS_UNIT IN ( :businessUnits ) ) \n");
        countSql.append("WHERE RI_PO_LINE_ITEM.R_STATUS = 'A' \n");
        countSql.append("AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN ( :businessUnits ) \n");

        // Then build the data query
        StringBuilder sql = new StringBuilder(512);
        sql.append("SELECT DISTINCT RI_PO_LINE_ITEM.PO_NUMBER, \n");
        sql.append("RI_PO_LINE_ITEM.RELEASE_NUM, \n");
        sql.append("RI_PO_LINE_ITEM.PO_LINE, \n");
        sql.append("RI_PO_LINE_ITEM.PART_NUMBER, \n");
        sql.append("RI_PO_LINE_ITEM.SUPPLIER, \n");
        sql.append("RI_PO_LINE_ITEM.ROUTE_CODE_SN, \n");
        sql.append("RI_PO_LINE_ITEM.BUSINESS_UNIT, \n");
        sql.append("G_ITEM_MASTER.COMM_REF_NUM, \n");
        sql.append("G_ITEM_MASTER.PART_GROUP, \n");
        sql.append("G_VENDOR.V_NAME, \n");
        sql.append("RI_PO_LINE_ITEM.SITE_CODE, \n");
        sql.append("RI_PO_LINE_ITEM.PART_REVISION \n");
        sql.append("FROM RI_PO_LINE_ITEM \n");
        sql.append("LEFT JOIN G_ITEM_MASTER \n");
        sql.append(" ON (RI_PO_LINE_ITEM.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n");
        sql.append("AND (G_ITEM_MASTER.BUSINESS_UNIT IN ( :businessUnits ) ) \n");
        sql.append("LEFT JOIN G_VENDOR \n");
        sql.append("ON     (RI_PO_LINE_ITEM.SUPPLIER = G_VENDOR.V_NUMBER) \n");
        sql.append("AND (G_VENDOR.BUSINESS_UNIT IN ( :businessUnits ) ) \n");
        sql.append("WHERE RI_PO_LINE_ITEM.R_STATUS = 'A' \n");
        sql.append("AND RI_PO_LINE_ITEM.BUSINESS_UNIT IN ( :businessUnits ) \n");

        // Add conditions to both queries
        if(!StringHelper.isNullorEmpty(req.getCommodityCode())){
            if(req.getCommodityCode().contains("%") || req.getCommodityCode().contains("_"))  {
               sql.append("  AND (G_ITEM_MASTER.COMM_REF_NUM LIKE :commodity) \n");
               countSql.append("  AND (G_ITEM_MASTER.COMM_REF_NUM LIKE :commodity) \n");
            } else {
               sql.append("  AND (G_ITEM_MASTER.COMM_REF_NUM = :commodity) \n");
               countSql.append("  AND (G_ITEM_MASTER.COMM_REF_NUM = :commodity) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getPartGroup())){
            if(req.getPartGroup().contains("%") || req.getPartGroup().contains("_"))  {
               sql.append("  AND (G_ITEM_MASTER.PART_GROUP LIKE :partGroup) \n");
               countSql.append("  AND (G_ITEM_MASTER.PART_GROUP LIKE :partGroup) \n");
            } else {
               sql.append("  AND (G_ITEM_MASTER.PART_GROUP = :partGroup) \n");
               countSql.append("  AND (G_ITEM_MASTER.PART_GROUP = :partGroup) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            if(req.getPartNumber().contains("%") || req.getPartNumber().contains("_"))  {
               sql.append("  AND (RI_PO_LINE_ITEM.PART_NUMBER LIKE :partNumber) \n");
               countSql.append("  AND (RI_PO_LINE_ITEM.PART_NUMBER LIKE :partNumber) \n");
            } else {
               sql.append("  AND (RI_PO_LINE_ITEM.PART_NUMBER = :partNumber ) \n");
               countSql.append("  AND (RI_PO_LINE_ITEM.PART_NUMBER = :partNumber ) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getPoNumber())){
            if(req.getPoNumber().contains("%") || req.getPoNumber().contains("_"))  {
               sql.append("  AND (RI_PO_LINE_ITEM.PO_NUMBER LIKE :poNumber) \n");
               countSql.append("  AND (RI_PO_LINE_ITEM.PO_NUMBER LIKE :poNumber) \n");
            } else {
               sql.append("  AND (RI_PO_LINE_ITEM.PO_NUMBER = :poNumber) \n");
               countSql.append("  AND (RI_PO_LINE_ITEM.PO_NUMBER = :poNumber) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getRouteCode())){
            if(req.getRouteCode().contains("%") || req.getRouteCode().contains("_"))  {
               sql.append("  AND (RI_PO_LINE_ITEM.ROUTE_CODE_SN LIKE :routeCode) \n");
               countSql.append("  AND (RI_PO_LINE_ITEM.ROUTE_CODE_SN LIKE :routeCode) \n");
            } else {
               sql.append("  AND (RI_PO_LINE_ITEM.ROUTE_CODE_SN = :routeCode) \n");
               countSql.append("  AND (RI_PO_LINE_ITEM.ROUTE_CODE_SN = :routeCode) \n");
            }
        }
        if(!StringHelper.isNullorEmpty(req.getSupplier())){
            if(req.getSupplier().contains("%") || req.getSupplier().contains("_"))  {
               sql.append("  AND (RI_PO_LINE_ITEM.SUPPLIER LIKE :supplier) \n");
               countSql.append("  AND (RI_PO_LINE_ITEM.SUPPLIER LIKE :supplier) \n");
            } else {
               sql.append("  AND (RI_PO_LINE_ITEM.SUPPLIER = :supplier) \n");
               countSql.append("  AND (RI_PO_LINE_ITEM.SUPPLIER = :supplier) \n");
            }
        }
        if(!isNull(req.getPoLineNumber()) && req.getPoLineNumber() != 0){
               sql.append("  AND (RI_PO_LINE_ITEM.PO_LINE = :LineNumber) \n");
               countSql.append("  AND (RI_PO_LINE_ITEM.PO_LINE = :LineNumber) \n");
           }
        if(!isNull(req.getReleaseNumber()) && req.getReleaseNumber() != 0){
               sql.append("  AND (RI_PO_LINE_ITEM.RELEASE_NUM = :releaseNum) \n");
               countSql.append("  AND (RI_PO_LINE_ITEM.RELEASE_NUM = :releaseNum) \n");
           }
        if(!StringHelper.isNullorEmpty(req.getSiteCode())) {
            if(req.getSiteCode().contains("%") || req.getSiteCode().contains("_"))  {
                sql.append("  AND (RI_PO_LINE_ITEM.SITE_CODE LIKE :siteCode) \n");
                countSql.append("  AND (RI_PO_LINE_ITEM.SITE_CODE LIKE :siteCode) \n");
            } else {
                sql.append("  AND (RI_PO_LINE_ITEM.SITE_CODE = :siteCode) \n");
                countSql.append("  AND (RI_PO_LINE_ITEM.SITE_CODE = :siteCode) \n");
            }
        }
        // Add supplier restriction to both queries
        sql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "RI_PO_LINE_ITEM", "SUPPLIER", "SITE_CODE", activeBySiteCode));
        countSql.append(utilDAO.getSupplierRestrictSQL(req.getSupplierSiteCodeMap(), "RI_PO_LINE_ITEM", "SUPPLIER", "SITE_CODE", activeBySiteCode));
        
        // Add order by clause to data query only
        sql.append(" ORDER BY RI_PO_LINE_ITEM.PO_NUMBER ASC \n");
        
        // Add pagination to data query
//
        // Extract pagination parameters from loadOptions if available
         Long skipRows = 0L;
         Long takeRows = 0L;

              // First check if loadOptions has pagination info
          if (req.getLoadOptions() != null && !req.getLoadOptions().isEmpty()) {
                 if (req.getLoadOptions().containsKey("take") && req.getLoadOptions().get("take") != null) {
                          takeRows = Long.parseLong(req.getLoadOptions().get("take"));
                     }
                 if (req.getLoadOptions().containsKey("skip") && req.getLoadOptions().get("skip") != null) {
                         skipRows = Long.parseLong(req.getLoadOptions().get("skip"));
                      }
            }

        if (!req.getExportingData() && takeRows > 0) {
            sql.append(" OFFSET ").append(skipRows).append(" ROWS ");
            sql.append(" FETCH NEXT ").append(takeRows).append(" ROWS ONLY ");
        }
        
        Session session = sessionFactory.getCurrentSession();
        
        // Execute count query first
        Long totalCount = 0L;
        if (req.getRequireTotalCount() != null && req.getRequireTotalCount()) {
            NativeQuery countQuery = session.createNativeQuery(countSql.toString());
            countQuery.setParameterList("businessUnits", buList);
            
            // Set parameters for count query
            if(!StringHelper.isNullorEmpty(req.getCommodityCode())){
                countQuery.setParameter("commodity", req.getCommodityCode());
            }
            if(!StringHelper.isNullorEmpty(req.getPartGroup())){
                countQuery.setParameter("partGroup", req.getPartGroup());
            }
            if(!StringHelper.isNullorEmpty(req.getPartNumber())){
                countQuery.setParameter("partNumber", req.getPartNumber());
            }
            if(!StringHelper.isNullorEmpty(req.getPoNumber())){
                countQuery.setParameter("poNumber", req.getPoNumber());
            }
            if(!StringHelper.isNullorEmpty(req.getRouteCode())){
                countQuery.setParameter("routeCode", req.getRouteCode());
            }
            if(!StringHelper.isNullorEmpty(req.getSupplier())){
                countQuery.setParameter("supplier", req.getSupplier());
            }
            if(!isNull(req.getPoLineNumber()) && req.getPoLineNumber() != 0){
                countQuery.setParameter("LineNumber", req.getPoLineNumber());
            }
            if(!isNull(req.getReleaseNumber()) && req.getReleaseNumber() != 0){
                countQuery.setParameter("releaseNum", req.getReleaseNumber());
            }
            if(!StringHelper.isNullorEmpty(req.getSiteCode())) {
                countQuery.setParameter("siteCode", req.getSiteCode());
            }
            
            Object countResult = countQuery.getSingleResult();
            if (countResult != null) {
                totalCount = ((Number) countResult).longValue();
            }
        }
        
        // Execute data query
        NativeQuery dataQuery = session.createNativeQuery(sql.toString());
        dataQuery.setParameterList("businessUnits", buList);
        
        // Set parameters for data query
        if(!StringHelper.isNullorEmpty(req.getCommodityCode())){
            dataQuery.setParameter("commodity", req.getCommodityCode());
        }
        if(!StringHelper.isNullorEmpty(req.getPartGroup())){
            dataQuery.setParameter("partGroup", req.getPartGroup());
        }
        if(!StringHelper.isNullorEmpty(req.getPartNumber())){
            dataQuery.setParameter("partNumber", req.getPartNumber());
        }
        if(!StringHelper.isNullorEmpty(req.getPoNumber())){
            dataQuery.setParameter("poNumber", req.getPoNumber());
        }
        if(!StringHelper.isNullorEmpty(req.getRouteCode())){
            dataQuery.setParameter("routeCode", req.getRouteCode());
        }
        if(!StringHelper.isNullorEmpty(req.getSupplier())){
            dataQuery.setParameter("supplier", req.getSupplier());
        }
        if(!isNull(req.getPoLineNumber()) && req.getPoLineNumber() != 0){
            dataQuery.setParameter("LineNumber", req.getPoLineNumber());
        }
        if(!isNull(req.getReleaseNumber()) && req.getReleaseNumber() != 0){
            dataQuery.setParameter("releaseNum", req.getReleaseNumber());
        }
        if(!StringHelper.isNullorEmpty(req.getSiteCode())) {
            dataQuery.setParameter("siteCode", req.getSiteCode());
        }
        
        List<Object[]> queryResponse = dataQuery.list();
        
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
            temp.setPartRevision((String) item[11]);
            response.add(temp);
        }
        
        resultMap.put(totalCount, response);
        return resultMap;
    }
    
    public List<RiPoLineItem> getRiPoLineItemRecordsToProcess(String businessUnit, String transtat) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "transtat", transtat));
        List<RiPoLineItem> poLineItemList = queryList(RiPoLineItem.class, conditions, session);
        return poLineItemList;
    }
    
    public List<RiCriteria> getRiCriteriaForPoLineItem(List<String> buList,
            RiPoLineItem poLineItem){
      
        List<RiCriteria> response = new ArrayList<>();
        StringBuilder sql = new StringBuilder(1048);
        sql.append("SELECT RI_CRITERIA.*\n"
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
        return response;
    }
    
    public void saveOrUpdateRiPoLineItem(RiPoLineItem poLineItem, String loginId) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        try {
            poLineItem.setDateModified(dateUtils.getCurrentUTCDate());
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
