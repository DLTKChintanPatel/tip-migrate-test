// LINT_TAG 5952A8CFCFCD2B04793DA4493C3A09779FA6EB118AAE4EEDD356B0815549BBA3
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.CteQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.CustomDataDTO;
import com.tiptech.tipqadatamodel.dto.NcCauseCodePortableParametersDTO;
import com.tiptech.tipqadatamodel.dto.NcSQMListDTO;
import com.tiptech.tipqadatamodel.dto.NcVoidDTO;
import com.tiptech.tipqadatamodel.dto.NonconformanceListDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.enums.NcRecordColumns;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.Pair;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.codehaus.plexus.util.StringUtils;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Repository(value = "NonconformanceListDAO")
@Transactional
public class NonconformanceListDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(NonconformanceListDAO.class);
    private static final String COMMA_DELIMITER = ",";
    private static final String NEW_LINE_SEPARATOR = "\n";
    @Autowired
    private ExportLicenseDAO exportLicenseDAO;

    @Autowired
    private PaginationUtilDAO paginationUtilDAO;


    public List<Nonconform> getNonconformList( String businessUnit, String workOrder, String operation, Long stepOrder, Long stepOrderSub ) {
        StringBuilder sql = new StringBuilder(3072);
        sql.append("SELECT NCSN, \n" );
        sql.append("NC_PN, \n" );
        sql.append("NC_STATUS, \n" );
        sql.append("NC_TYPE, \n" );
        sql.append("NC_TYPE_REV, \n" );
        sql.append("NC_SUPPLIER, \n" );
        sql.append("NC_DATE_DIS, \n" );
        sql.append("NCNUMBER, \n" );
        sql.append("MOD_LINK_SN, \n" );
        sql.append("NC_WHO_RESP, \n" );
        sql.append("NC_DEPT_RESP, \n" );
        sql.append("NC_SUMMARY, \n" );
        sql.append("NC_PN_COST, \n" );
        sql.append("NC_QTY_NC, \n" );
        sql.append("NC_LOT_QTY, \n" );
        sql.append("NC_QTY_INSP, \n" );
        sql.append("NC_DATE_CREAT, \n" );
        sql.append("NC_PO, \n" );
        sql.append("NC_LN, \n" );
        sql.append("NC_REC_NUM, \n" );
        sql.append("NC_INSPECTOR, \n" );
        sql.append("NC_SUP_PN, \n" );
        sql.append("NC_DRAW_NUM, \n" );
        sql.append("NC_DRAW_REV, \n" );
        sql.append("NC_DATE_PRE, \n" );
        sql.append("NC_DATE_CLS, \n" );
        sql.append("NC_SERIALS, \n" );
        sql.append("NC_BUYER, \n" );
        sql.append("NC_COMMODITY, \n" );
        sql.append("NC_CONTRACT, \n" );
        sql.append("NC_PROJECT, \n" );
        sql.append("NC_PRIORITY, \n" );
        sql.append("NC_REV, \n" );
        sql.append("MOD_LINK_FROM, \n" );
        sql.append("NC_PROGRAMCODE, \n" );
        sql.append("NC_LOCATION, \n" );
        sql.append("PATTERN_FORMAT, \n" );
        sql.append("NC_DATE_CCA, \n" );
        sql.append("NC_FACTORY_CODE, \n" );
        sql.append("NC_PN_REV, \n" );
        sql.append("SUPPLIER_RATE_QTY, \n" );
        sql.append("TYPE_SR_CLASS, \n" );
        sql.append("NC_FAIL_CHAIN, \n" );
        sql.append("NC_FAIL_CHAIN_LVL, \n" );
        sql.append("NC_REFERENCE_DOC, \n" );
        sql.append("EDIT_SERIALS, \n" );
        sql.append("NC_DATE_APPR, \n" );
        sql.append("WHO_MODIFIED, \n" );
        sql.append("DATE_MODIFIED, \n" );
        sql.append("OPERATION_CODE, \n" );
        sql.append("MANUFACTURER, \n" );
        sql.append("MOD_LINK_BROKEN, \n" );
        sql.append("DUE_DATE, \n" );
        sql.append("POPUP_COMPLETE, \n" );
        sql.append("NEXT_ESC_DATE, \n" );
        sql.append("LAST_ESC_LOGINID, \n" );
        sql.append("PLANNER, \n" );
        sql.append("PROCESS_CODE, \n" );
        sql.append("WORK_CENTER, \n" );
        sql.append("BUSINESS_UNIT, \n" );
        sql.append("CUSTOMER_NUMBER, \n" );
        sql.append("REVISION, \n" );
        sql.append("NC_END_ITEM_SN, \n" );
        sql.append("APPROVAL_MTSN, \n" );
        sql.append("ATTACH_GRP_APPR, \n" );
        sql.append("RELEASE_NUM, \n" );
        sql.append("LOT_NUMBER, \n" );
        sql.append("WORK_ORDER, \n" );
        sql.append("ORIGINATING_WORK_ORDER, \n" );
        sql.append("NC_MODEL_NUMBER, \n" );
        sql.append("FRACAS_IDENTIFIER, \n" );
        sql.append("NC_DOCUMENT_PRIORITY, \n" );
        sql.append("IS_IDENT_POPUP_REVISED, \n" );
        sql.append("IS_APPROVAL_TEXT_REVISED, \n" );
        sql.append("IS_APPROVAL_ATTACHMENT_REVISED, \n" );
        sql.append("IS_KEY_DATA_MODIFIED, \n" );
        sql.append("SITE_CODE, \n" );
        sql.append("CUSTOMER_NCNUMBER, \n" );
        sql.append("HEAT_CODE, \n" );
        sql.append("TRACE_CODE, \n" );
        sql.append("TASK_PLAN_COMPLETE, \n" );
        sql.append("DM_DOC_REV, \n" );
        sql.append("NC_LOT_CONTROLLED, \n" );
        sql.append("NC_PART_CRITICALITY, \n" );
        sql.append("MFG_PART_NUMBER, \n" );
        sql.append("PART_FAMILY, \n" );
        sql.append("PRODUCT_GROUP, \n" );
        sql.append("PRODUCT_SUBGROUP, \n" );
        sql.append("ESCSN, \n" );
        sql.append("WORK_SUPERVISOR, \n" );
        sql.append("DATE_CHECKED_IN, \n" );
        sql.append("DATE_CHECKED_OUT, \n" );
        sql.append("DATE_RELEASED, \n" );
        sql.append("CHECKED_IN_BY, \n" );
        sql.append("CHECKED_OUT_BY, \n" );
        sql.append("RELEASED_BY, \n" );
        sql.append("PHYS_ACCOUNT_MTSN, \n" );
        sql.append("CHECKED_STATUS, \n" );
        sql.append("SALES_ORDER_NUMBER, \n" );
        sql.append("SALES_ORDER_LINE_NUMBER, \n" );
        sql.append("NC_TOOL_NUM, \n" );
        sql.append("GT_COMM_REF_NUM, \n" );
        sql.append("ASSOC_WORK_ORDER_ADDED, \n" );
        sql.append("ASSOC_RECEIVER_ADDED, \n" );
        sql.append("STEP_ORDER, \n" );
        sql.append("STEP_ORDER_SUB, \n" );
        sql.append("NONCONFORM_PK, \n" );
        sql.append("PART_EXTENDED_COST, \n" );
        sql.append("HOLD_OPERATION_CODE, \n" );
        sql.append("HOLD_STEP_ORDER, \n" );
        sql.append("HOLD_STEP_ORDER_SUB, \n" );
        sql.append("REWORK_OPERATION_CODE, \n" );
        sql.append("REWORK_STEP_ORDER, \n" );
        sql.append("REWORK_STEP_ORDER_SUB, \n" );
        sql.append("BIN_LOCATION_CODE, \n" );
        sql.append("HOST_ORGANIZATION, \n" );
        sql.append("SPLIT_FROM_NC, \n" );
        sql.append("HOST_MRP_TYPE, \n");
        sql.append("HOST_LAST_IMPORT_DATE, \n");
        sql.append("OWNER \n");
        sql.append("FROM NONCONFORM \n" );
        sql.append("WHERE WORK_ORDER = :wo \n" );
        sql.append("AND BUSINESS_UNIT = :bu \n" );
        sql.append("AND ( \n" );
        sql.append("(OPERATION_CODE = :op \n" );
        sql.append("AND STEP_ORDER = :step \n" );
        if ( stepOrderSub != null ) {
            sql.append("AND STEP_ORDER_SUB = :step_sub \n");
        }
        sql.append( ") OR \n" );
        sql.append("(HOLD_OPERATION_CODE = :op \n" );
        sql.append("AND HOLD_STEP_ORDER = :step \n" );
        if ( stepOrderSub != null ) {
            sql.append("AND HOLD_STEP_ORDER_SUB = :step_sub \n" );
        }
        sql.append(") OR  \n" );
        sql.append("(REWORK_OPERATION_CODE = :op \n" );
        sql.append("AND REWORK_STEP_ORDER = :step \n" );
        if ( stepOrderSub != null ) {
            sql.append("AND REWORK_STEP_ORDER_SUB = :step_sub \n");
        }
        sql.append( ")) \n" );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity( Nonconform.class );

        //Add parameters in:
        query.setParameter( "wo", workOrder );
        query.setParameter( "bu", businessUnit );
        query.setParameter( "op", operation );
        query.setParameter( "step", stepOrder );
        if ( stepOrderSub != null ) {
            query.setParameter( "step_sub", stepOrderSub );
        }

        List<Nonconform> list = query.list();
        return list;
    }

    public List<String> getNonconformanceSerialList( List<String> businessUnits, String workOrder, String operation, Long stepOrder, Long stepOrderSub, String nextOperation, Long nextStepOrder, Long nextStepOrderSub ) {
        StringBuffer sb = new StringBuffer(2048);

        sb.append( "SELECT DISTINCT S.SN \n" );
        sb.append( "FROM NC_SERIAL_MASTER S \n" );
        sb.append( "INNER JOIN NONCONFORM N ON N.NCSN = S.NCSN and N.BUSINESS_UNIT = S.BUSINESS_UNIT \n" );
        sb.append( "INNER JOIN NC_TYPE_HIST NT ON NT.TYPE_CODE = N.NC_TYPE AND NT.TYPE_REV = N.NC_TYPE_REV AND NT.BUSINESS_UNIT = N.BUSINESS_UNIT \n" );
        sb.append( "WHERE N.WORK_ORDER = :wo \n" );
        sb.append( "AND N.BUSINESS_UNIT IN ( :buList ) \n" );
        sb.append( "AND N.NC_STATUS NOT IN ( 'VD', 'CLS' ) \n" );
        sb.append( "AND ( \n" );
        sb.append( "  (N.OPERATION_CODE = :op  \n" );
        sb.append( "   AND N.STEP_ORDER = :step \n" );
        if ( stepOrderSub != null ) {
            sb.append( "   AND N.STEP_ORDER_SUB = :stepSub \n" );
        }
        sb.append( "   AND (N.HOLD_OPERATION_CODE IS NULL OR N.HOLD_OPERATION_CODE = '') \n" );
        sb.append( "  ) \n" );
        sb.append( "  OR \n" );
        sb.append( "  (N.OPERATION_CODE = :op  \n" );
        sb.append( "   AND N.STEP_ORDER = :step \n" );
        if ( stepOrderSub != null ) {
            sb.append( "   AND N.STEP_ORDER_SUB = :stepSub \n" );
        }
        sb.append( "   AND N.NC_STATUS = 'NEW' \n" );
        sb.append( "  ) \n" );
        sb.append( "  OR \n" );
        sb.append( "  (N.HOLD_OPERATION_CODE = :op  \n" );
        sb.append( "   AND N.HOLD_STEP_ORDER = :step \n" );
        if ( stepOrderSub != null ) {
            sb.append( "   AND N.HOLD_STEP_ORDER_SUB = :stepSub \n" );
        }
        sb.append( "   AND N.NC_STATUS IN ('WD', 'WA','SPR','WA','WPD') \n" );
        sb.append( "  ) \n" );
        if ( StringUtils.isNotEmpty( nextOperation ) ) {
            sb.append( "  OR \n" );
            sb.append( "  (N.REWORK_OPERATION_CODE = :nextOp \n" );
            sb.append( "   AND N.REWORK_STEP_ORDER = :nextStep \n" );
            if ( nextStepOrderSub != null ) {
                sb.append( "   AND N.REWORK_STEP_ORDER_SUB = :nextStepSub \n" );
            }
            sb.append( "   AND N.NC_STATUS = 'WCL' \n" );
            sb.append( "  ) \n" );
            sb.append( "  OR \n" );
            sb.append( "  (NC_STATUS = 'WCA'  \n" );
            sb.append( "   AND NT.MOVE_CCA_TO_CLS = 'F'  \n" );
            sb.append( "   AND REWORK_OPERATION_CODE = :nextOp  \n" );
            sb.append( "   AND REWORK_STEP_ORDER = :nextStep  \n" );
            if ( nextStepOrderSub != null ) {
                sb.append( "   AND REWORK_STEP_ORDER_SUB = :nextStepSub \n" );
            }
            sb.append( "  ) \n" );
        }
        sb.append( "  OR \n" );
        sb.append( "  (NC_STATUS = 'WCA'  \n" );
        sb.append( "   AND NT.MOVE_CCA_TO_CLS = 'T'  \n" );
        sb.append( "   AND N.HOLD_OPERATION_CODE = :op  \n" );
        sb.append( "   AND N.HOLD_STEP_ORDER = :step  \n" );
        if ( stepOrderSub != null ) {
            sb.append( "   AND N.HOLD_STEP_ORDER_SUB = :stepSub \n" );
        }
        sb.append( "  ) \n" );
        sb.append( ") \n" );
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
             sb.append("OPTION(RECOMPILE)\n");
        }

        logger.debug( "getNonconformanceSerialList: " + sb.toString() );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter( "wo", workOrder );
        query.setParameterList( "buList", businessUnits );
        query.setParameter( "op", operation );
        query.setParameter( "step", stepOrder );
        if ( stepOrderSub != null ) {
            query.setParameter( "stepSub", stepOrderSub );
        }
        if ( StringUtils.isNotEmpty( nextOperation ) ) {
            query.setParameter( "nextOp", nextOperation );
            query.setParameter( "nextStep", nextStepOrder );
            if ( nextStepOrderSub != null ) {
                query.setParameter( "nextStepSub", nextStepOrderSub );
            }
        }

        List<String> list = query.list();
        return list;

    }

    public List<NonconformanceListDTO> getNonconformanceList(String atRework, List<String> businessUnits, String serials,
                         String orderNum, String operation, String stepOrder, String subStepOrder, String partNum, String ncStatus, boolean isShowLimitedRecord) throws Exception {
        List<NonconformanceListDTO> response = new ArrayList();

//        if (businessUnits != null && orderNum != null) {
        if (businessUnits != null) {
            //Build the query string:
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT ");
            if (serials != null) {
                sql.append("S.SN, ");
            } else {
                sql.append("'' as SN, ");
            }
            sql.append("    N.NC_SUPPLIER, N.NC_PO, N.NCNUMBER, N.NC_STATUS, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_DATE_CREAT, N.NC_INSPECTOR, N.NC_DATE_CLS, N.WHO_MODIFIED, N.NC_PN, ( \n");
            sql.append("    SELECT PART_DESC \n");
            sql.append("    FROM G_ITEM_MASTER \n");
            sql.append("    WHERE N.NC_PN = G_ITEM_MASTER.PART_NUMBER AND BUSINESS_UNIT IN :businessUnits) AS PART_DESC, \n");
            sql.append(" N.NC_QTY_NC, N.NC_SUMMARY, N.NC_WHO_RESP, N.NCSN, NT.ACTIVATE_DISPOSITION_MANAGER \n");  //JPC 3/9/16 ID31952 Added NC_SUMMARY.  //mob 3/10/16 #31960: Added NC_WHO_RESP
            if (serials != null) {
                sql.append("FROM NONCONFORM N, NC_SERIAL_MASTER S, NC_TYPE_HIST NT \n");
                sql.append("WHERE N.NCSN = S.NCSN AND N.BUSINESS_UNIT = S.BUSINESS_UNIT \n");
                sql.append("AND S.SN IN (").append(serials).append(") AND N.NC_SERIALS = 'T' \n");
            } else {
                sql.append("FROM NONCONFORM N, NC_TYPE_HIST NT \n");
                sql.append("WHERE N.NC_SERIALS = 'F' \n");
            }
            if(orderNum != null && !orderNum.equals("")) {
                sql.append("AND ((N.WORK_ORDER = :orderNum) OR (N.NCSN IN (SELECT NCSN FROM NC_MULTIPLE_WORK_ORDERS NMWO WHERE NMWO.WORK_ORDER = :orderNum AND NMWO.BUSINESS_UNIT = :businessUnit))) \n");
            }
            sql.append("AND N.NC_TYPE = NT.TYPE_CODE AND N.NC_TYPE_REV = NT.TYPE_REV AND NT.BUSINESS_UNIT = :businessUnit \n");
            if ("N".equalsIgnoreCase(atRework)) {
                sql.append("AND ((NC_STATUS = 'NEW' AND OPERATION_CODE = :operation AND STEP_ORDER = :stepOrder AND STEP_ORDER_SUB = :subStepOrder) ");
                sql.append("OR ");
                sql.append("(NC_STATUS IN ('WD', 'WA','SPR','WA','WPD') AND HOLD_OPERATION_CODE = :operation AND HOLD_STEP_ORDER = :stepOrder AND HOLD_STEP_ORDER_SUB = :subStepOrder) ");
                sql.append("OR ");
                sql.append("(NC_STATUS IN ('WCL', 'CLS') AND ");
                sql.append("  ((REWORK_OPERATION_CODE = :operation AND REWORK_STEP_ORDER = :stepOrder AND REWORK_STEP_ORDER_SUB = :subStepOrder) ");
                sql.append("  OR ");
                sql.append("  (((REWORK_OPERATION_CODE IS NULL OR REWORK_OPERATION_CODE = '') AND (REWORK_STEP_ORDER IS NULL ) AND (REWORK_STEP_ORDER_SUB IS NULL)) ");
                sql.append("    AND HOLD_OPERATION_CODE = :operation AND HOLD_STEP_ORDER = :stepOrder AND HOLD_STEP_ORDER_SUB = :subStepOrder)))");
                sql.append("    OR ");
                sql.append("(NC_STATUS = 'WCA' AND NT.MOVE_CCA_TO_CLS = 'T' AND HOLD_OPERATION_CODE = :operation AND HOLD_STEP_ORDER = :stepOrder AND HOLD_STEP_ORDER_SUB = :subStepOrder) ");
                sql.append("    OR ");
                sql.append("(NC_STATUS = 'WCA' AND NT.MOVE_CCA_TO_CLS = 'F' AND ");
                sql.append("  ((REWORK_OPERATION_CODE = :operation AND REWORK_STEP_ORDER = :stepOrder AND REWORK_STEP_ORDER_SUB = :subStepOrder) ");
                sql.append("  OR ");
                sql.append("  (((REWORK_OPERATION_CODE IS NULL OR REWORK_OPERATION_CODE = '') AND (REWORK_STEP_ORDER IS NULL ) AND (REWORK_STEP_ORDER_SUB IS NULL)) ");
                sql.append("    AND HOLD_OPERATION_CODE = :operation AND HOLD_STEP_ORDER = :stepOrder AND HOLD_STEP_ORDER_SUB = :subStepOrder))))");
            }

            if (partNum != null) {
                sql.append("AND N.NC_PN = :partNum \n");
            }
            sql.append("AND N.BUSINESS_UNIT = :businessUnit AND N.NC_STATUS <> 'VD' \n");
            if ("Y".equalsIgnoreCase(atRework)) {
                sql.append("AND N.NC_STATUS = 'WCL' \n");
            }
            if(!StringHelper.isNullorEmpty(ncStatus)) {
                sql.append("AND N.NC_STATUS = :ncStatus \n");
            }
            if(isShowLimitedRecord) {
                sql.append("AND N.NC_DATE_CREAT > :ncDateCreat ");
            }

            sql.append("UNION \n"); //mwi 10/19/2016 - 32653 - add in records for the work order that have the disposition manager active
            sql.append("SELECT ");
            if (serials != null) {
                sql.append("S.SN, ");
            } else {
                sql.append("'' as SN, ");
            }
            sql.append("    N.NC_SUPPLIER, N.NC_PO, N.NCNUMBER, N.NC_STATUS, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_DATE_CREAT, N.NC_INSPECTOR, N.NC_DATE_CLS, N.WHO_MODIFIED, N.NC_PN, ( \n");
            sql.append("    SELECT PART_DESC \n");
            sql.append("    FROM G_ITEM_MASTER \n");
            sql.append("    WHERE N.NC_PN = G_ITEM_MASTER.PART_NUMBER AND BUSINESS_UNIT IN :businessUnits) AS PART_DESC, \n");
            sql.append(" N.NC_QTY_NC, N.NC_SUMMARY, N.NC_WHO_RESP, N.NCSN, NT.ACTIVATE_DISPOSITION_MANAGER \n");
            if (serials != null) {
                sql.append("FROM NONCONFORM N, NC_SERIAL_MASTER S, NC_TYPE_HIST NT \n");
                sql.append("WHERE N.NCSN = S.NCSN AND N.BUSINESS_UNIT = S.BUSINESS_UNIT \n");
                sql.append("AND S.SN IN (").append(serials).append(") AND N.NC_SERIALS = 'T' \n");
            } else {
                sql.append("FROM NONCONFORM N, NC_TYPE_HIST NT \n");
                sql.append("WHERE N.NC_SERIALS = 'F' \n");
            }
            if(orderNum != null && !orderNum.equals("")) {
                sql.append("AND ((N.WORK_ORDER = :orderNum) OR (N.NCSN IN (SELECT NCSN FROM NC_MULTIPLE_WORK_ORDERS NMWO WHERE NMWO.WORK_ORDER = :orderNum AND NMWO.BUSINESS_UNIT = :businessUnit))) \n");
            }
            sql.append("AND N.NC_TYPE IN (SELECT TYPE_CODE FROM NC_TYPE_HIST WHERE ACTIVATE_DISPOSITION_MANAGER = 'T' AND TYPE_REV = N.NC_TYPE_REV AND BUSINESS_UNIT IN :businessUnits) \n");
            sql.append("AND N.NC_TYPE = NT.TYPE_CODE AND N.NC_TYPE_REV = NT.TYPE_REV AND NT.BUSINESS_UNIT = :businessUnit \n");
            if (partNum != null) {
                sql.append("AND N.NC_PN = :partNum \n");
            }
            sql.append("AND N.BUSINESS_UNIT = :businessUnit AND N.NC_STATUS <> 'VD' \n");
            if ("Y".equalsIgnoreCase(atRework)) {
                sql.append("AND N.NC_STATUS = 'WCL' \n");
            }

            if(!StringHelper.isNullorEmpty(ncStatus)) {
                sql.append("AND N.NC_STATUS = :ncStatus \n");
            }

            if(isShowLimitedRecord) {
                sql.append("AND N.NC_DATE_CREAT > :ncDateCreat ");
            }

            sql.append("ORDER BY NCSN \n");

            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            
            //Add parameters in:
            query.setParameterList("businessUnits", businessUnits);
            query.setParameter("businessUnit", businessUnits.get(0));

            if(orderNum != null && !orderNum.equals("")) {
                query.setParameter("orderNum", orderNum);
            }
            if ("N".equalsIgnoreCase(atRework)) {
                query.setParameter("operation", operation);
                query.setParameter("stepOrder", stepOrder);
                query.setParameter("subStepOrder", subStepOrder);
            }
//            if (operation != null && "N".equalsIgnoreCase(atRework)){
//                query.setParameter("operation", operation);
//            }
//            if (stepOrder != null){
//                query.setParameter("stepOrder", stepOrder);
//            }
//            if (subStepOrder != null){
//                query.setParameter("subStepOrder", subStepOrder);
//            }
            if (partNum != null) {
                query.setParameter("partNum", partNum);
            }

            if(!StringHelper.isNullorEmpty(ncStatus)) {
                query.setParameter("ncStatus", ncStatus);
            }

            if(isShowLimitedRecord) {
                Date currentDate = dateUtils.getCurrentUTCDate();
                Date filteredDate = DateUtils.addOrSubtractMonths(currentDate, -12);
                query.setParameter("ncDateCreat", filteredDate);
            }

            logger.log(Level.DEBUG, "The query information is: " + sql.toString());
            logger.log(Level.DEBUG,
                    " BUSINESS_UNITS = " + businessUnits.toString() + ", orderNum=" + orderNum + ", operation=" + operation + ", stepOrder=" + stepOrder + ", subStepOrder=" + subStepOrder);

            List<Object[]> queryResponse = query.list();
            for (Object[] record : queryResponse) {
                response.add(new NonconformanceListDTO(record));
            }
        }
        return response;
    }
    //mwi 6/6/2016 #31965 - returns a list of open (have not been closed or voided) nonconformances
    public List<NonconformanceListDTO> getOpenNcData(String businessUnit, String masterBusinessUnit, String orderNum, String serialNumber) throws Exception{
        List<NonconformanceListDTO> response = new ArrayList();

        if (businessUnit != null) {
            //Build the query string:
            StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT ");
            sql.append(" S.SN, N.NC_SUPPLIER, N.NC_PO, N.NCNUMBER, N.NC_STATUS, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_DATE_CREAT, N.NC_INSPECTOR, N.NC_DATE_CLS, N.WHO_MODIFIED, N.NC_PN, \n");
            sql.append("    (SELECT PART_DESC \n");
            sql.append("    FROM G_ITEM_MASTER \n");
            sql.append("    WHERE N.NC_PN = G_ITEM_MASTER.PART_NUMBER AND BUSINESS_UNIT IN (:businessUnit, :masterBusinessUnit)) AS PART_DESC, \n");
            sql.append(" N.NC_QTY_NC, N.NC_SUMMARY, N.NC_WHO_RESP, N.NCSN, T.ACTIVATE_DISPOSITION_MANAGER \n");
            sql.append("FROM NONCONFORM N \n");
            sql.append("LEFT OUTER JOIN NC_SERIAL_MASTER S \n");
            sql.append("  ON S.NCSN = N.NCSN \n");
            sql.append("  AND S.BUSINESS_UNIT = N.BUSINESS_UNIT, \n");
            sql.append("NC_TYPE T \n");
            sql.append("WHERE N.BUSINESS_UNIT = :businessUnit \n");
            sql.append("AND T.BUSINESS_UNIT = N.BUSINESS_UNIT \n");
            sql.append("AND T.TYPE_REV = N.NC_TYPE_REV \n");
            sql.append("AND N.NC_TYPE = T.TYPE_CODE \n");
            if(orderNum != null && !orderNum.equals("")) {
                sql.append("AND ((N.WORK_ORDER = :orderNum) OR (N.NCSN IN ( \n");
                sql.append("    SELECT NCSN \n");
                sql.append("    FROM NC_MULTIPLE_WORK_ORDERS NMWO \n");
                sql.append("    WHERE NMWO.WORK_ORDER = :orderNum \n");
                sql.append("    AND NMWO.BUSINESS_UNIT = :businessUnit))) \n");
            }
            /*else {
                sql.append("AND (N.NCSN IN ( \n");
                sql.append("    SELECT NCSN \n");
                sql.append("    FROM NC_MULTIPLE_WORK_ORDERS NMWO \n");
                sql.append("    WHERE NMWO.WORK_ORDER = :orderNum \n");
                sql.append("    AND NMWO.BUSINESS_UNIT = :businessUnit)) \n");
            }*/
            sql.append("AND S.SN = :serialNumber \n");
            sql.append("AND N.NC_SERIALS = 'T' \n");
            sql.append("AND N.NC_STATUS NOT IN ('CLS', 'VD') \n");
            sql.append("AND T.ALLOW_MULTI_IP_POPULATE = 'T' \n");   //Only return nonconformances with NC types which allow multiple IPs.
            sql.append("ORDER BY N.NCSN \n");

            //Get current session and create query:
            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            //Add parameters in:
            query.setParameter("businessUnit", businessUnit);
            if(orderNum != null && !orderNum.equals("")) {
                query.setParameter("orderNum", orderNum);
            }
            query.setParameter("serialNumber", serialNumber);
            query.setParameter("masterBusinessUnit", masterBusinessUnit);

            logger.log(Level.DEBUG, "The query information is : "+ sql.toString());
            logger.log(Level.DEBUG,
                " BUSINESS_UNIT=" + businessUnit + " MASTER_BUSINESS_UNIT =" + masterBusinessUnit);

            List<Object[]> queryResponse = query.list();
            for (Object[] record : queryResponse){
                response.add(new NonconformanceListDTO(record));
            }
        }
        return response;
    }

    public CteQueryResponseDTO getBaseNcSelectionResultsCTE(String lockString, QueryOptionsDTO qOptions, boolean isSupplierRestricted) {
        StringBuilder sql = new StringBuilder(2048);
        List<SelectDTO> selects = qOptions.getSelects();
        String cteName = "BaseNcSelectionResultCte";
        sql.append(" " + cteName + " AS ( \n");
        getSelectQueryForNcList(sql);
        // handle selection additions here
        for ( SelectDTO s : selects ) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM NONCONFORM \n");
        for (String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }
        sql.append("LEFT JOIN G_WORK_CENTER ON (G_WORK_CENTER.WORK_CENTER = NONCONFORM.WORK_CENTER AND G_WORK_CENTER.BUSINESS_UNIT IN (:buList)) \n");
        sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (NONCONFORM.NC_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" = AC_IDS1.LOGINID) \n");
        sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (NONCONFORM.NC_INSPECTOR = AC_IDS2.LOGINID) \n");
        sql.append("LEFT JOIN G_VENDOR ON (NONCONFORM.NC_SUPPLIER = G_VENDOR.V_NUMBER) \n");
        sql.append("        AND (G_VENDOR.BUSINESS_UNIT IN (:buList)) \n");
        sql.append("LEFT JOIN G_APPR_GROUPS G_APPR_GROUP ON (NONCONFORM.NC_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" = G_APPR_GROUP.APPROVAL_GROUP) \n");
        sql.append("        AND (G_APPR_GROUP.BUSINESS_UNIT IN (:buList)) \n");
        sql.append("LEFT JOIN G_CUSTOMER ON (NONCONFORM.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER) \n");
        sql.append("        AND (G_CUSTOMER.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) \n");
        sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = NONCONFORM.NC_PN AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) \n" );
        sql.append("LEFT JOIN NC_TYPE_HIST ON \n");
        sql.append("        NC_TYPE_HIST.TYPE_CODE = NONCONFORM.NC_TYPE \n");
        sql.append("        AND NC_TYPE_HIST.BUSINESS_UNIT IN (:buList) \n");
        sql.append("        AND NC_TYPE_HIST.TYPE_REV = NONCONFORM.NC_TYPE_REV \n");
        sql.append("LEFT JOIN G_PROJECT G_PROJECT ON NONCONFORM.NC_PROJECT = G_PROJECT.PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buListWithParent ) \n");
        sql.append("        AND NC_TYPE_HIST.TYPE_REV = NONCONFORM.NC_TYPE_REV \n");
        sql.append("        AND NC_TYPE_HIST.BUSINESS_UNIT in ( :buList ) \n");
        sql.append("LEFT JOIN NC_HOLD_REL ON NC_HOLD_REL.NCSN = NONCONFORM.NCSN AND NC_HOLD_REL.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT \n" );
        sql.append("LEFT JOIN G_LOCK_FILE ON \n");
        sql.append("        G_LOCK_FILE.LOCK_SN = NONCONFORM.NCSN \n");
        sql.append("        AND G_LOCK_FILE.BUSINESS_UNIT IN (:buList) \n");
        sql.append("        AND G_LOCK_FILE.MODULE_CODE = 'NC' \n");
        sql.append("        AND G_LOCK_FILE.RECORD_LOCKED = 'T' \n");
        if (!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_D ") && isSupplierRestricted) {
            sql.append("LEFT JOIN NCLINE_D ON NONCONFORM.NCSN = NCLINE_D.NCSN AND NCLINE_D.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT \n");
        }
        if (!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_C ") && isSupplierRestricted) {
            sql.append("LEFT JOIN NCLINE_C ON NONCONFORM.NCSN = NCLINE_C.NCSN AND NCLINE_C.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT \n");
        }
        sql.append(")");
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

    public CteQueryResponseDTO getFullNcListResultsCTE(String lockString, String baseNcSelectionResultCte, QueryOptionsDTO qOptions,
                                                       Map<String, Set<String>> supplierSiteCodeMap, String customer, String businessUnit,
                                                       boolean isSupplierRestricted, boolean siteCodeActivated, String loginid, String filterString) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "FullNcListResultsCte";
        sql.append(" " + cteName + " AS ( \n");
        sql.append(" SELECT * FROM " + baseNcSelectionResultCte + "\n");
        sql.append(" WHERE \n");

        sql.append(" NONCONFORM.BUSINESS_UNIT =  :businessUnit \n");
        sql.append(" AND NONCONFORM.NC_TYPE IN (:ncTypes) \n");
        if (!isNull(customer) && !customer.isEmpty()) {
            sql.append("AND NONCONFORM.CUSTOMER_NUMBER = :customer \n");
        }

        if (isSupplierRestricted) {
            sql.append(" AND ( \n");
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("NONCONFORM", "NC_WHO_RESP",  siteCodeActivated, loginid, businessUnit));
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForTask("NONCONFORM", "NC_TASK_PLAN", "NCSN",
                    "ASSIGN_TO", "TASK_COMPLETE", "T", siteCodeActivated, loginid, businessUnit));
            sql.append(" OR ");
            sql.append(getNoCauseCodeCheckSqlForNcList());
            sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' and NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'C' and NCLINE_C.CA_CODE in " + getCauseCodeCheckSqlForNcList() + ")\n");
            sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' and NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'D' and NCLINE_D.CAUSE_CODE in " + getCauseCodeCheckSqlForNcList() + ")\n");
            sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'F' and (NCLINE_D.CAUSE_CODE in " + getCauseCodeCheckSqlForNcList() + ")\n" );
            sql.append(" OR (NCLINE_C.CA_CODE in " + getCauseCodeCheckSqlForNcList() + "))\n");
            sql.append(" )\n");
            sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "NONCONFORM", "NC_SUPPLIER", "SITE_CODE", siteCodeActivated));
        }
        for (String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }

        if (!filterString.isEmpty()) {
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }
        sql.append(")");
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

    public CteQueryResponseDTO getNcListIncludingFailChainCTE(String lockString, String baseNcSelectionResultCte, String fullNcListResultsCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "NcListIncludingFailChainCte";
        sql.append(" " + cteName + " AS ( \n");
        sql.append("    SELECT * \n");
        sql.append("    FROM " + baseNcSelectionResultCte + " " + lockString + " \n");
        sql.append("    UNION \n");
        sql.append("    SELECT * \n");
        sql.append("    FROM " + fullNcListResultsCte + " " + lockString + " \n");
        sql.append(")");
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

    public CteQueryResponseDTO getNcListAfterFilteringExportUnrestrictedCTE(String lockString, String ncListResultCte,
                                                                            String itemMasterInfoCte, String exportControlActiveCte, String securityGroupCte, String countryCodesByLoginIdCte, String exportLicenseCte) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "NcListAfterFilteringExportUnrestrictedCte";
        sql.append(" " + cteName + " AS ( \n");
        sql.append("    SELECT ncRecord.* \n");
        sql.append("    FROM " + ncListResultCte + " ncRecord " + lockString + "\n");
        sql.append("    LEFT JOIN " + itemMasterInfoCte + " IMI " + lockString + " ON (ncRecord.NC_PN = IMI.PART_NUMBER) \n");
        sql.append("    CROSS APPLY " + exportControlActiveCte + " ECA " + lockString + " \n");
        sql.append("    WHERE  1 = 1 \n");
        // apply export control and proprietary logic
        sql.append(" AND " + exportLicenseDAO.filterExportUnrestrictedQueryString(lockString, "IMI",
                exportControlActiveCte, securityGroupCte, countryCodesByLoginIdCte, exportLicenseCte));
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }


    public Map<Long, List<NcSQMListDTO>> getListNcForPagination(Map<String, Set<String>> supplierSiteCodeMap, String customer, String businessUnit, List<String> businessUnitList, List<String> ncTypes, QueryOptionsDTO qOptions,
                                                     List<String> buListWithParent, boolean isSupplierRestricted, boolean siteCodeActivated, String loginid,
                                                     Boolean isRestrictedSupplier, Map<String, String> loadOptions, Boolean exportingData) {

        logger.debug("getListNc dao start: " + Long.toString(System.currentTimeMillis()));

        Map<Long, List<NcSQMListDTO>> resultMap = new HashMap<>();
        List<NcSQMListDTO> ncSqmListDto = new ArrayList<>();
        List<SelectDTO> selects = qOptions.getSelects();

        ObjectMapper objectMapper = new ObjectMapper();
        Long skipRows = 0L;
        Long takeRows = 0L;
        String sortSelector = "";
        String sortOrder = "";
        Long totalCount = 0L;
        String filterString = "";
        String lockString = "";
        String currentDate = "";

        if (selects != null && selects.size() > 0) {
            paginationUtilDAO.updateEnumWithCustomFields(selects);
        }

        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            lockString = "WITH (NOLOCK)";
            currentDate = "GETDATE()";
        } else {
            currentDate = "SYSDATE";
        }

        if (loadOptions.containsKey("sort")) {
            Pair<String, String> sortOptions = paginationUtilDAO.getSortOptions(loadOptions.get("sort"));
            sortSelector = sortOptions.getLeft();
            sortOrder = sortOptions.getRight();
        }
        if (loadOptions.containsKey("filter")) {
            Map<String, Map<String,String>> columnMapping = NcRecordColumns.toMap();
            filterString = paginationUtilDAO.getFilterString(loadOptions.get("filter"), columnMapping, false);
        }
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("take"))) {
            takeRows = Long.parseLong(loadOptions.get("take"));
        }
        if (loadOptions != null && loadOptions.size() > 0 && !isNull(loadOptions.get("skip"))) {
            skipRows = Long.parseLong(loadOptions.get("skip"));
        }

        if (businessUnit != null && ncTypes != null) {
            // Get country codes associated with the logged-in user
            CteQueryResponseDTO countryCodesByLoginIdCte = PaginationUtilDAO.getCountryCodeByLoginIdCTE("CountryCodesByLoginId", lockString);

            // Define the relevant business units
            CteQueryResponseDTO businessUnitsCte = PaginationUtilDAO.getBusinessUnitsCTE("BusinessUnits", lockString);

            // Retrieve item master information and categorize items based on country code and proprietary status
            CteQueryResponseDTO itemMasterCte = PaginationUtilDAO.getItemMastersCTE("ItemMasterInfo", lockString, "NONCONFORM", "NC_PN", false, businessUnitsCte.getCteName());

            // Retrieve relevant export license information
            CteQueryResponseDTO exportLicenseCte = PaginationUtilDAO.getExportLicensesCTE("ExportLicenses", lockString, currentDate, businessUnitsCte.getCteName());

            // Check if export control is active
            CteQueryResponseDTO exportControlActiveCte = PaginationUtilDAO.getExportControlActiveCTE("ExportControlActive", lockString);


            // Retrieve security group information for the logged-in user
            CteQueryResponseDTO securityGroupCte = PaginationUtilDAO.getSecurityGroupInfoCTE("SecurityGroupInfo", lockString, businessUnitsCte.getCteName());

            CteQueryResponseDTO proprietaryPartCheckCte = getProprietaryPartCheckCTE(lockString);

            // Determine if access is managed by site code
            CteQueryResponseDTO managedBySiteCodeCte = PaginationUtilDAO.getManageBySiteCodeCTE("ManageBySiteCode", lockString, businessUnitsCte.getCteName());

            // Check if the supplier is restricted
            CteQueryResponseDTO restrictSupplierCte = PaginationUtilDAO.getRestrictSupplierCTE("RestrictSupplier", lockString, businessUnitsCte.getCteName());

            // Retrieve supplier site codes for the logged-in user
            CteQueryResponseDTO supplierSiteCodesCte = PaginationUtilDAO.getSupplierSiteCodesCTE("SupplierSiteCodes", lockString, businessUnitsCte.getCteName());

            // Get Base NC list result
            CteQueryResponseDTO initialNcListCte = getBaseSelectionNcListCTE("InitialNcListCte", lockString, qOptions, supplierSiteCodeMap, customer,
                    businessUnit, isSupplierRestricted, siteCodeActivated, loginid, filterString);
            CteQueryResponseDTO ncListResultsCte = initialNcListCte;


            Boolean includeFailChain = false; // TODO: habib remove
            CteQueryResponseDTO ncRecordsCorrespondingFailChainsCte = null;
            CteQueryResponseDTO ncListIncludingFailChainCte = null;
            if (includeFailChain) {
                QueryOptionsDTO includeFailChainQueryOption = getQueryOptionForFailChain(lockString, initialNcListCte.getCteName());
                ncRecordsCorrespondingFailChainsCte = getBaseSelectionNcListCTE("NcRecordsCorrespondingFailChainsCte", lockString, includeFailChainQueryOption, supplierSiteCodeMap,
                        customer, businessUnit, isSupplierRestricted, siteCodeActivated, loginid, filterString);
                ncListIncludingFailChainCte = getNcListIncludingFailChainCTE(lockString, initialNcListCte.getCteName(), ncRecordsCorrespondingFailChainsCte.getCteName());
                ncListResultsCte = ncListIncludingFailChainCte;
            }
            CteQueryResponseDTO exportUnrestrictedNcListCte = getNcListAfterFilteringExportUnrestrictedCTE(lockString, ncListResultsCte.getCteName(), itemMasterCte.getCteName(), exportControlActiveCte.getCteName(),
                    securityGroupCte.getCteName(), countryCodesByLoginIdCte.getCteName(), exportLicenseCte.getCteName());


            CteQueryResponseDTO finalNcListCte = exportUnrestrictedNcListCte;
            CteQueryResponseDTO causeCodeLineDataCte = null;
            CteQueryResponseDTO ncRecordsWithCauseCodeAccessCte = null;
            // cause code filtering
            isRestrictedSupplier = false; //TODO: habib remove
            if (isRestrictedSupplier) {
                causeCodeLineDataCte = getCauseCodePortableParametersCTE(lockString, exportUnrestrictedNcListCte.getCteName());
                ncRecordsWithCauseCodeAccessCte = getNcRecordsWithCauseCodeAccessCTE(lockString, causeCodeLineDataCte.getCteName(), exportUnrestrictedNcListCte.getCteName());
                finalNcListCte = ncRecordsWithCauseCodeAccessCte;
            }

            StringBuilder sql = new StringBuilder(2048);
            sql.append("WITH " + NEW_LINE_SEPARATOR);
            sql.append(countryCodesByLoginIdCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            sql.append(businessUnitsCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            sql.append(itemMasterCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            sql.append(exportLicenseCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            sql.append(exportControlActiveCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            sql.append(securityGroupCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            sql.append(proprietaryPartCheckCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            sql.append(managedBySiteCodeCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            sql.append(restrictSupplierCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            sql.append(supplierSiteCodesCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            sql.append(initialNcListCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            if (includeFailChain != null && includeFailChain) {
                sql.append(ncRecordsCorrespondingFailChainsCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
                sql.append(ncListIncludingFailChainCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
            }
            sql.append(exportUnrestrictedNcListCte.getQueryString() + NEW_LINE_SEPARATOR);

            if (isRestrictedSupplier) {
                sql.append(COMMA_DELIMITER + NEW_LINE_SEPARATOR);
                sql.append(causeCodeLineDataCte.getQueryString() + COMMA_DELIMITER + NEW_LINE_SEPARATOR);
                sql.append(ncRecordsWithCauseCodeAccessCte.getQueryString() + NEW_LINE_SEPARATOR);
            }
            final String queryAlias = "PR";
            sql.append(paginationUtilDAO.getPaginatedResultsQueryString(lockString, finalNcListCte.getCteName(), queryAlias));

//            if (loadOptions.containsKey("filterOnAdditionalColumn")) {
//                Map<String, Map<String,String>> columnMapping = NcRecordColumns.toMap();
//                columnMapping.get("additionalColumns").put("dbName", queryAlias);
//                filterString = paginationUtilDAO.getFilterString(loadOptions.get("filterOnAdditionalColumn"),
//                        columnMapping, true);
//
//                if (!filterString.isEmpty()) {
//                    sql.append(" WHERE 1 = 1 \n");
//                    sql.append(" AND ( \n");
//                    sql.append(filterString);
//                    sql.append(" )\n");
//                }
//            }

            if (StringUtils.isEmpty(sortSelector)) {
                sql.append("ORDER BY " + queryAlias + ".NCSN");
            } else {
                Map<String, String> columnInfo = NcRecordColumns.getMappedColumn(sortSelector);
                if (columnInfo == null) {
                    columnInfo = DynamicColumnManager.getDynamicColumnProperties(sortSelector);
                }
                sql.append(paginationUtilDAO.getSortQueryString(columnInfo, sortOrder, queryAlias));
            }

            if (exportingData != null && !exportingData) {
                paginationUtilDAO.getSkipAndTakeRowQueryString(loadOptions, sql);
            }


            logger.debug( "getListNc: " + sql.toString() );
            System.out.println("Habib NC Pagination: " + sql.toString());

            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());


            if (!isNull(customer) && !customer.isEmpty()) {
                query.setParameter("customer", customer);
            }
            if (ncTypes.isEmpty()) {
                ncTypes.add("");
            }
            query.setParameterList("ncTypes", ncTypes);
            query.setParameter("businessUnit", businessUnit);
            query.setParameterList("buList", businessUnitList);
            query.setParameterList("buListWithParent", buListWithParent);
            query.setParameter("loginId", loginid);
            Map<String, List> vars = qOptions.getLists();
            for (String key : vars.keySet()) {
                query.setParameterList(key, vars.get(key));
            }
            Map<String, Date> dates = qOptions.getDates();
            for (String key : dates.keySet()) {
                query.setParameter(key, dates.get(key));
            }

            if (exportingData != null && !exportingData) {
                query.setParameter("skipRows", skipRows);
                if(takeRows > 0) {
                    query.setParameter("takeRows", takeRows);
                }
            }

            logger.debug("getListNc run query: " + Long.toString(System.currentTimeMillis()));
            System.out.println("HABIB: getListNc run query: " + Long.toString(System.currentTimeMillis()));

            List<Object[]> queryResponse = query.list();

            logger.debug("getListNc build dto: " + Long.toString(System.currentTimeMillis()));
            System.out.println("HABIB: getListNc build dto: " + Long.toString(System.currentTimeMillis()));

            for (Object item[] : queryResponse) {
                NcSQMListDTO ncRecord = new NcSQMListDTO();
                ncRecord.setSiteCode((String) item[0]);
                ncRecord.setNcNumber((String) item[1]);
                ncRecord.setNcType((String) item[2]);
                ncRecord.setNcStatus((String) item[3]);
                ncRecord.setNcPartNumber((String) item[4]);
                ncRecord.setNcDateCreated((Date) item[5]);
                ncRecord.setNcDateClosed((Date) item[6]);
                ncRecord.setNcSummary((String) item[7]);
                ncRecord.setNcPo((String) item[8]);
                Long ncLn = (item[9] != null ? ((BigDecimal) item[9]).longValue() : null);
                ncRecord.setNcLn(ncLn);
                long ncsn = ((BigDecimal) item[10]).longValue();
                Long typeRev = (item[11] != null ? ((BigDecimal) item[11]).longValue() : null);
                ncRecord.setNcWhoResp((String) item[12]);
                Long relNum = ((item[13] != null) ? ((BigDecimal) item[13]).longValue() : null);
                ncRecord.setReleaseNum(relNum);
                ncRecord.setNcsn(ncsn);
                if (typeRev != null) {
                    ncRecord.setNcTypeRev(typeRev);
                }
                ncRecord.setNcSupplier((String) item[14]);
                ncRecord.setNcLotQty((BigDecimal) item[15]);
                ncRecord.setNcQtyNc((BigDecimal) item[16]);
                ncRecord.setNcInspector((String) item[17]);
                ncRecord.setNcPnRev((String) item[18]);
                ncRecord.setNcBuyer((String) item[19]);
                ncRecord.setNcRecNum((String) item[20]);
                ncRecord.setWorkOrder((String) item[21]);
                ncRecord.setNcCommodity((String) item[22]);
                ncRecord.setNcFactoryCode((String) item[23]);
                ncRecord.setNcLocation((String) item[24]);
                ncRecord.setNcContract((String) item[25]);
                ncRecord.setNcProject((String) item[26]);
                ncRecord.setNcPriority((String) item[27]);
                ncRecord.setNcProgramcode((String) item[28]);
                ncRecord.setNcRev((String) item[29]);
                ncRecord.setPlanner((String) item[30]);
                ncRecord.setManufacturer((String) item[31]);
                ncRecord.setLastEscLoginid((String) item[32]);
                ncRecord.setNextEscDate((Date) item[33]);
                ncRecord.setCustomerNumber((String) item[34]);
                ncRecord.setNcDateCca((Date) item[35]);
                ncRecord.setNcDatePre((Date) item[36]);
                ncRecord.setNcDateAppr((Date) item[37]);
                ncRecord.setDateModified((Date) item[38]);
                ncRecord.setDueDate((Date) item[39]);
                ncRecord.setNcDocumentPriority((String) item[40]);
                ncRecord.setCustomerNcnumber((String) item[41]);
                ncRecord.setAssignedToName(item[90] != null ? (String) item[90]: StringHelper.getConcatenatedString((String) item[42], (String) item[43]));
                ncRecord.setAuthorName(StringHelper.getConcatenatedString((String) item[44], (String) item[45]));
                ncRecord.setSupplierName((String) item[46]);
                ncRecord.setCustomerName((String) item[47]);
                ncRecord.setPartDescription((String) item[48]);
                ncRecord.setPartOnHold((String) item[49]);
                ncRecord.setCheckedInBy((String) item[50]);
                ncRecord.setDateCheckedIn((Date) item[51]);
                ncRecord.setCheckedOutBy((String) item[52]);
                ncRecord.setDateCheckedOut((Date) item[53]);
                ncRecord.setReleasedBy((String) item[54]);
                ncRecord.setDateReleased((Date) item[55]);
                ncRecord.setCheckedStatus((String) item[56]);
                String physAcct = ((String) item[57]);
                ncRecord.setPhysicalAccountability("T".equals(physAcct)? Boolean.TRUE: Boolean.FALSE);
                ncRecord.setDelayMin((item[58] != null ? ((Number)item[58]).longValue() : 0));
                ncRecord.setTypeSrRate((String) item[59]);
                ncRecord.setAllowPortalViewWoCause((String) item[60]);
                ncRecord.setNcPnCost((BigDecimal) item[61]);
                ncRecord.setPartExtendedCost((BigDecimal) item[62]);
                ncRecord.setWorkCenter((String) item[63]);
                ncRecord.setNcFailChain((String) item[64]);
                Long ncFailChainLvl = (item[65] != null ? ((BigDecimal) item[65]).longValue() : null);
                ncRecord.setNcFailChainLvl(ncFailChainLvl);
                ncRecord.setSplitFromNc((String) item[66]);
                ncRecord.setOperationCode((String) item[67]);
                ncRecord.setStepOrder(item[68] != null ? ((BigDecimal) item[68]).longValue() : null);
                ncRecord.setStepOrderSub(item[69] != null ? ((BigDecimal) item[69]).longValue() : null);
                ncRecord.setWorkCenterDesc((String) item[70]);
                ncRecord.setBusinessUnit((String) item[71]);
                ncRecord.setProprietary((String) item[72]);
                ncRecord.setCountryCode((String) item[73]);
                ncRecord.setBinLocationCode((String) item[74]);
                ncRecord.setLotNumber((String) item[75]);
                if (item[76] != null) {
                    ncRecord.setNcDateDis((Date) item[76]);
                }
                ncRecord.setProductGroup((String) item[77]);
                ncRecord.setProductSubgroup((String) item[78]);
                ncRecord.setOwner((String) item[79]);
                ncRecord.setNcQtyInsp((BigDecimal) item[80]);
                ncRecord.setSrCauseCodeUsedFromTab((String) item[81]);
                ncRecord.setNcProjectDesc((String) item[82]);
                ncRecord.setNcEndItemSn((String) item[83]);
                ncRecord.setNcModelNumber((String) item[84]);
                if (item[85] != null) {
                    ncRecord.setNcHold((String) item[85]);
                } else {
                    ncRecord.setNcHold("F");
                }
                ncRecord.setAppliesToMassProcess((String) item[86]);
                ncRecord.setAppliesToMassReverse((String) item[87]);
                ncRecord.setLockedBy((String) item[88]);
                ncRecord.setAssetNumber((String) item[89]);
                int i = 90; //TODO: habib
                if (isRestrictedSupplier) {
                    i = 92;
                }
                // additional fields?
                List<CustomDataDTO> addFields = new ArrayList<>();
                if ( selects.size() > 0 ) {
                    for ( SelectDTO s : selects ) {
                        i++;
                        CustomDataDTO data = new CustomDataDTO();
                        data.setName(s.getSelectAs());
                        data.setDisplayName(s.getDisplayKey());
                        data.setCustomValue(item[i]);
                        addFields.add(data);
                    }
                }
                ncRecord.setAdditionalFields(addFields);
                ncSqmListDto.add(ncRecord);
                totalCount = ((Number) item[++i]).longValue();
            }
        }
        logger.debug("getListNc dao done: " + Long.toString(System.currentTimeMillis()));
        resultMap.put(totalCount, ncSqmListDto);
        return resultMap;

    }

    private QueryOptionsDTO getQueryOptionForFailChain(String lockString, String ncListCte) {
        QueryOptionsDTO option = new QueryOptionsDTO();
        option.getCriteria().add(" AND ( NONCONFORM.NC_FAIL_CHAIN IN (SELECT DISTINCT NC_FAIL_CHAIN FROM " + ncListCte + " " + lockString + " WHERE NC_FAIL_CHAIN IS NOT NULL)) " + "\n");
        option.getCriteria().add(" AND ( NONCONFORM.NCSN NOT IN (SELECT DISTINCT NCSN FROM " + ncListCte + " " + lockString + ")) " + "\n");

        return option;
    }

    public String getNoCauseCodeCheckSqlForNcList() {
        StringBuilder sql = new StringBuilder();
        sql.append("( ( \n");
        sql.append("(NC_TYPE_HIST.TYPE_SR_RATE = 'T' AND NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'C' AND (NCLINE_C.CA_CODE is NULL OR NCLINE_C.CA_CODE = ''))\n");
        sql.append("OR\n");
        sql.append("(NC_TYPE_HIST.TYPE_SR_RATE = 'T' AND NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'D' AND (NCLINE_D.CAUSE_CODE is NULL OR NCLINE_D.CAUSE_CODE = ''))\n");
        sql.append("OR\n");
        sql.append("(NC_TYPE_HIST.TYPE_SR_RATE = 'F' AND (NCLINE_C.CA_CODE is NULL OR NCLINE_C.CA_CODE = '') AND (NCLINE_D.CAUSE_CODE is NULL OR NCLINE_D.CAUSE_CODE = ''))\n");
        sql.append(")\n");
        sql.append("AND NC_TYPE_HIST.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T')\n");
        return sql.toString();
    }

    public List<NcVoidDTO> getNcVoidData(List<String> buList, QueryOptionsDTO qOptions, Map<String, Set<String>> supplierSiteCodeMap, List<String> ncTypesToView, boolean activeBySiteCode) {
        List<NcVoidDTO> result = new ArrayList<>();
        List<SelectDTO> selects = qOptions.getSelects();

        StringBuffer sql = new StringBuffer(2048);

        sql.append("SELECT NCSN, \n");
        sql.append("NCNUMBER,  \n");
        sql.append("NC_REV,  \n");
        sql.append("BUSINESS_UNIT, \n");
        sql.append("NC_STATUS,  \n");
        sql.append("NC_QTY_NC,  \n");
        sql.append("WORK_ORDER,  \n");
        sql.append("NC_REC_NUM,  \n");
        sql.append("NC_PO,  \n");
        sql.append("NC_LN,  \n");
        sql.append("NC_SUPPLIER,  \n");
        sql.append("NC_SUP_PN,  \n");
        sql.append("NC_INSPECTOR,  \n");
        sql.append("NC_DATE_CREAT,  \n");
        sql.append("NC_LOCATION,  \n");
        sql.append("NC_FAIL_CHAIN,  \n");
        sql.append("NC_REFERENCE_DOC,  \n");
        sql.append("NC_PN, \n");
        sql.append("(SELECT COUNT(1) FROM NCLINE WHERE NCSN = NONCONFORM.NCSN AND BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) AS CNT_LINE,  \n");
        sql.append("(SELECT COUNT(1) FROM NCLINE_C WHERE NCSN = NONCONFORM.NCSN AND BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) AS CNT_CAUSE,  \n");
        sql.append("(SELECT COUNT(1) FROM NCLINE_D WHERE NCSN = NONCONFORM.NCSN AND BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) AS CNT_DISP,  \n");
        sql.append("(SELECT COUNT(1) FROM NC_APPR WHERE NCSN = NONCONFORM.NCSN AND BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) AS CNT_APPR,  \n");
        sql.append("(SELECT COUNT(1) FROM NCLINE_CLS WHERE NCSN = NONCONFORM.NCSN AND BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) AS CNT_CLOSE, \n");
        sql.append("NC_TYPE, \n");
        sql.append("NC_TYPE_REV, \n");
        sql.append("NC_WHO_RESP \n");
        // handle selection additions here
        for ( SelectDTO s : selects ) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM NONCONFORM \n");
        for (String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }

        sql.append("WHERE BUSINESS_UNIT = :busUnit \n");
        if(!isNull(ncTypesToView) && !ncTypesToView.isEmpty()) {
            sql.append("AND NC_TYPE IN (:ncTypesToView) \n");
        }
        for (String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }
        sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "NONCONFORM", "NC_SUPPLIER", "SITE_CODE", activeBySiteCode ));
        sql.append("ORDER BY NONCONFORM.NCSN");


        logger.debug( "getListNc: " + sql.toString() );

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("busUnit", buList.get(0));
        if (!isNull(ncTypesToView) && !ncTypesToView.isEmpty()) {
            query.setParameterList("ncTypesToView", ncTypesToView);
        }
        if ( sql.indexOf("buList") > -1 ) {
            query.setParameterList("buList", buList);
        }
        Map<String, List> vars = qOptions.getLists();
        for (String key : vars.keySet()) {
            query.setParameterList(key, vars.get(key));
        }
        Map<String, Date> dates = qOptions.getDates();
        for (String key : dates.keySet()) {
            query.setParameter(key, dates.get(key));
        }

        List<Object[]> queryResponse = query.list();

        for (Object item[] : queryResponse) {
            NcVoidDTO dto = new NcVoidDTO();

            dto.setNcsn( ((BigDecimal)item[0]).longValue());
            dto.setNcnumber((String)item[1]);
            dto.setNcRev((String)item[2]);
            dto.setBusinessUnit((String)item[3]);
            dto.setNcStatus((String)item[4]);
            if ( item[5] != null) {
                dto.setNcQtyNc((BigDecimal)item[5]);
            }
            dto.setWorkOrder((String)item[6]);
            dto.setNcRecNum((String)item[7]);
            dto.setNcPo((String)item[8]);
            if (item[9] != null ) {
                dto.setNcLn(((BigDecimal)item[9]).longValue());
            }
            dto.setNcSupplier((String)item[10]);
            dto.setNcSupPn((String)item[11]);
            dto.setNcInspector((String)item[12]);
            if ( item[13] != null) {
                dto.setNcDateCreat((Date)item[13]);
            }
            dto.setNcLocation((String)item[14]);
            dto.setNcFailChain((String)item[15]);
            dto.setNcReferenceDoc((String)item[16]);
            dto.setNcPn((String)item[17]);
            dto.setCntLine(((Number)item[18]).longValue());
            dto.setCntCause(((Number)item[19]).longValue());
            dto.setCntDisp(((Number)item[20]).longValue());
            dto.setCntAppr(((Number)item[21]).longValue());
            dto.setCntClose(((Number)item[22]).longValue());
            dto.setNcType((String)item[23]);
            dto.setNcTypeRev((item[24]) == null? 0L: ((Number)item[24]).longValue());
            dto.setNcWhoResp((String)item[25]);

            List<CustomDataDTO> addFields = new ArrayList<>();
            if ( selects.size() > 0 ) {
                int i = 25;
                for ( SelectDTO s : selects ) {
                    i++;
                    CustomDataDTO data = new CustomDataDTO();
                    data.setName(s.getSelectAs());
                    data.setDisplayName(s.getDisplayKey());
                    data.setCustomValue(item[i]);
                    addFields.add(data);
                }
            }
            dto.setAdditionalFields(addFields);
            result.add(dto);
        }

        return result;
    }



    public List<NcCauseCodePortableParametersDTO> getCauseCodePortableParametersByNcsnList(List<Long> ncsnList,
                                                                                           String businessUnit) {
        List<NcCauseCodePortableParametersDTO> causeCodeLineObjLists = buildAndExecutequeryForCauseCodeFromLineTables("NCLINE", "P",  ncsnList,
                 businessUnit);
        causeCodeLineObjLists.addAll(buildAndExecutequeryForCauseCodeFromLineTables("NCLINE_C", "C",  ncsnList,
                businessUnit));
        causeCodeLineObjLists.addAll(buildAndExecutequeryForCauseCodeFromLineTables("NCLINE_D", "D",  ncsnList,
                businessUnit));

        return causeCodeLineObjLists;
    }

private List<NcCauseCodePortableParametersDTO> buildAndExecutequeryForCauseCodeFromLineTables(String lineTable,
                                                                  String tabCode,
                                                                  List<Long> ncsnList,
                                                                  String businessUnit) {


        String fieldName = "NCLINE_C".equals(lineTable) ? "LINES.CA_CODE" : "LINES.CAUSE_CODE";

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT LINES.BUSINESS_UNIT, LINES.NCSN, \n");
        sql.append("    '" + tabCode + "' AS TAB_CODE, \n");
        sql.append("    " + fieldName + " AS CAUSE_CODE, \n");
        sql.append(" G_CAUSE_CODES.ALLOW_PORTAL_VIEW, \n");
        sql.append(" G_CAUSE_CODES.CHARGE_V \n");
        sql.append(" FROM " + lineTable + " LINES \n");
        sql.append(" INNER JOIN G_CAUSE_CODES ON \n");
        sql.append(" " + fieldName + " = G_CAUSE_CODES.CAUSE_CODE \n");
        sql.append(" AND LINES.BUSINESS_UNIT = G_CAUSE_CODES.BUSINESS_UNIT \n");
        sql.append("    WHERE \n");
        sql.append(getInClause("NCSN", ncsnList));
        sql.append("    AND LINES.BUSINESS_UNIT = :businessUnit \n");
        String nullOrEmptyCheckSql = utilDAO.getFieldNameNullOrEmptyCheckSql(fieldName);
        sql.append(" AND " + nullOrEmptyCheckSql);
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> queryResults = query.list();

        List<NcCauseCodePortableParametersDTO> causeCodeLineObjList = queryResults.stream().map(NcCauseCodePortableParametersDTO::new).collect(Collectors.toList());

        return causeCodeLineObjList;
    }

    public String getCauseCodeCheckSqlForNcList() {
        StringBuilder sql = new StringBuilder();
        sql.append("\n (Select CAUSE_CODE from G_CAUSE_CODES\n");
        sql.append(" where \n");
        sql.append("(ALLOW_PORTAL_VIEW = 'T' or CHARGE_V = 'T') \n");
        sql.append("AND R_STATUS = 'A' AND BUSINESS_UNIT IN (:buList))\n");
        return sql.toString();
    }

    private void getSelectQueryForNcList(StringBuilder sql) {
        sql.append(" SELECT DISTINCT NONCONFORM.SITE_CODE, NONCONFORM.NCNUMBER, NONCONFORM.NC_TYPE, \n");
        sql.append("  NONCONFORM.NC_STATUS, NONCONFORM.NC_PN, NONCONFORM.NC_DATE_CREAT, \n");
        sql.append("  NONCONFORM.NC_DATE_CLS, NONCONFORM.NC_SUMMARY, NONCONFORM.NC_PO, \n");
        sql.append("  NONCONFORM.NC_LN, NONCONFORM.NCSN, NONCONFORM.NC_TYPE_REV, NONCONFORM.NC_WHO_RESP, \n");
        sql.append("  NONCONFORM.RELEASE_NUM, NONCONFORM.NC_SUPPLIER, \n"); // 15
        sql.append("  NONCONFORM.NC_LOT_QTY, \n");
        sql.append("  NONCONFORM.NC_QTY_NC, \n");
        sql.append("  NONCONFORM.NC_INSPECTOR, \n");
        sql.append("  NONCONFORM.NC_PN_REV, \n");
        sql.append("  NONCONFORM.NC_BUYER, \n"); // 20
        sql.append("  NONCONFORM.NC_REC_NUM, \n");
        sql.append("  NONCONFORM.WORK_ORDER, \n");
        sql.append("  NONCONFORM.NC_COMMODITY, \n");
        sql.append("  NONCONFORM.NC_FACTORY_CODE, \n");
        sql.append("  NONCONFORM.NC_LOCATION, \n"); // 25
        sql.append("  NONCONFORM.NC_CONTRACT, \n");
        sql.append("  NONCONFORM.NC_PROJECT, \n");
        sql.append("  NONCONFORM.NC_PRIORITY, \n");
        sql.append("  NONCONFORM.NC_PROGRAMCODE, \n");
        sql.append("  NONCONFORM.NC_REV, \n"); // 30
        sql.append("  NONCONFORM.PLANNER, \n");
        sql.append("  NONCONFORM.MANUFACTURER, \n");
        sql.append("  NONCONFORM.LAST_ESC_LOGINID, \n");
        sql.append("  NONCONFORM.NEXT_ESC_DATE, \n");
        sql.append("  NONCONFORM.CUSTOMER_NUMBER, \n"); // 35
        sql.append("  NONCONFORM.NC_DATE_CCA, \n");
        sql.append("  NONCONFORM.NC_DATE_PRE, \n");
        sql.append("  NONCONFORM.NC_DATE_APPR, \n");
        sql.append("  NONCONFORM.DATE_MODIFIED, \n");
        sql.append("  NONCONFORM.DUE_DATE, \n"); //40
        sql.append("  NONCONFORM.NC_DOCUMENT_PRIORITY, \n");
        sql.append("  NONCONFORM.CUSTOMER_NCNUMBER, \n");
        sql.append("  AC_IDS1.FIRSTNAME AS ASSIGNED_TO_FIRSTNAME, AC_IDS1.LASTNAME AS ASSIGNED_TO_LASTNAME, \n");
        sql.append("  AC_IDS2.FIRSTNAME AS AUTHOR_FIRSTNAME, AC_IDS2.LASTNAME AS AUTHOR_LASTNAME, \n"); //46
        sql.append("  G_VENDOR.V_NAME, \n");
        sql.append("  G_CUSTOMER.CUSTOMER_NAME, \n");
        sql.append("  G_ITEM_MASTER.PART_DESC, \n" );
        sql.append("  G_ITEM_MASTER.PART_IS_ON_HOLD, \n" ); // 50
        sql.append("  NONCONFORM.CHECKED_IN_BY, NONCONFORM.DATE_CHECKED_IN, \n");
        sql.append("  NONCONFORM.CHECKED_OUT_BY, NONCONFORM.DATE_CHECKED_OUT, \n");
        sql.append("  NONCONFORM.RELEASED_BY, NONCONFORM.DATE_RELEASED, \n");
        sql.append("  NONCONFORM.CHECKED_STATUS, \n"); //57
        sql.append("(SELECT PHYSICAL_ACCOUNTABILITY FROM NC_TYPE_HIST NT \n");
        sql.append(" WHERE NT.TYPE_CODE = NONCONFORM.NC_TYPE \n");
        sql.append(" AND NT.TYPE_REV = NONCONFORM.NC_TYPE_REV \n"); //55
        sql.append(" AND NT.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) AS PHYSICAL_ACCOUNTABILITY, \n"); //58
        sql.append("(SELECT SUM(DELAY_MIN) FROM NC_AGING WHERE NC_AGING.NCSN = NONCONFORM.NCSN \n");
        sql.append("  AND NC_AGING.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) AS DELAY_MIN, \n");
        sql.append("NC_TYPE_HIST.TYPE_SR_RATE, \n"); //60
        sql.append("NC_TYPE_HIST.ALLOW_PORTAL_VIEW_WO_CAUSE, \n");
        sql.append("NONCONFORM.NC_PN_COST, \n");
        sql.append("NONCONFORM.PART_EXTENDED_COST, \n");
        sql.append("NONCONFORM.WORK_CENTER, \n");
        sql.append("NONCONFORM.NC_FAIL_CHAIN, \n"); //65
        sql.append("NONCONFORM.NC_FAIL_CHAIN_LVL, \n");
        sql.append("NONCONFORM.SPLIT_FROM_NC, \n");
        sql.append("NONCONFORM.OPERATION_CODE, \n");
        sql.append("NONCONFORM.STEP_ORDER, \n");
        sql.append("NONCONFORM.STEP_ORDER_SUB, \n"); //70
        sql.append("G_WORK_CENTER.WC_DESC, \n");
        sql.append("NONCONFORM.BUSINESS_UNIT, \n");
        sql.append("G_ITEM_MASTER.PROPRIETARY, \n");
        sql.append("G_ITEM_MASTER.COUNTRY_CODE, \n");
        sql.append("NONCONFORM.BIN_LOCATION_CODE, \n");
        sql.append("NONCONFORM.LOT_NUMBER, \n");
        sql.append("NONCONFORM.NC_DATE_DIS, \n");
        sql.append("NONCONFORM.PRODUCT_GROUP, \n");
        sql.append("NONCONFORM.PRODUCT_SUBGROUP, \n");
        sql.append("NONCONFORM.OWNER, \n"); // 80
        sql.append("NONCONFORM.NC_QTY_INSP, \n");
        sql.append("NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB, \n");
        sql.append("G_PROJECT.PROJECT_DESC, \n");
        sql.append("NONCONFORM.NC_END_ITEM_SN, \n" );
        sql.append("NONCONFORM.NC_MODEL_NUMBER, \n" ); // 85
        sql.append("NC_HOLD_REL.IS_ON_HOLD, \n" );
        sql.append("NC_TYPE_HIST.APPLIES_TO_MASS_PROCESS, \n");
        sql.append("NC_TYPE_HIST.APPLIES_TO_MASS_REVERSE, \n");
        sql.append("G_LOCK_FILE.LOCK_BY, \n");
        sql.append("NONCONFORM.NC_TOOL_NUM, \n");
        sql.append("G_APPR_GROUP.GROUP_NAME \n"); // 91
    }

    public CteQueryResponseDTO getBaseSelectionNcListCTE(String cteName, String lockString, QueryOptionsDTO qOptions,
                                     Map<String, Set<String>> supplierSiteCodeMap, String customer, String businessUnit,
                                     boolean isSupplierRestricted, boolean siteCodeActivated, String loginid, String filterString) {

        List<SelectDTO> selects = qOptions.getSelects();
        StringBuilder sql = new StringBuilder(512);
        sql.append(" " + cteName + " AS (\n");
        getSelectQueryForNcList(sql);
        // handle selection additions here
        for ( SelectDTO s : selects ) {
            sql.append(", \n");
            sql.append(s.getDbField());
            sql.append(" AS ");
            sql.append(s.getSelectAs());
        }
        sql.append(" \n");

        sql.append("FROM NONCONFORM " + lockString + " \n");
        for (String join : qOptions.getJoins()) {
            sql.append(join);
            sql.append("\n");
        }
        sql.append("LEFT JOIN G_WORK_CENTER " + lockString + " ON (G_WORK_CENTER.WORK_CENTER = NONCONFORM.WORK_CENTER AND G_WORK_CENTER.BUSINESS_UNIT IN (:buList)) \n");
        sql.append("LEFT JOIN AC_IDS AC_IDS1 " + lockString + " ON (NONCONFORM.NC_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" = AC_IDS1.LOGINID) \n");
        sql.append("LEFT JOIN AC_IDS AC_IDS2 " + lockString + " ON (NONCONFORM.NC_INSPECTOR = AC_IDS2.LOGINID) \n");
        sql.append("LEFT JOIN G_VENDOR " + lockString + " ON (NONCONFORM.NC_SUPPLIER = G_VENDOR.V_NUMBER) \n");
        sql.append("        AND (G_VENDOR.BUSINESS_UNIT IN (:buList)) \n");
        sql.append("LEFT JOIN G_APPR_GROUPS G_APPR_GROUP " + lockString + " ON (NONCONFORM.NC_WHO_RESP ");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
        }
        sql.append(" = G_APPR_GROUP.APPROVAL_GROUP) \n");
        sql.append("        AND (G_APPR_GROUP.BUSINESS_UNIT IN (:buList)) \n");
        sql.append("LEFT JOIN G_CUSTOMER " + lockString + " ON (NONCONFORM.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER) \n");
        sql.append("        AND (G_CUSTOMER.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) \n");
        sql.append("LEFT JOIN G_ITEM_MASTER " + lockString + " ON G_ITEM_MASTER.PART_NUMBER = NONCONFORM.NC_PN AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) \n" );
        sql.append("LEFT JOIN NC_TYPE_HIST " + lockString + " ON \n");
        sql.append("        NC_TYPE_HIST.TYPE_CODE = NONCONFORM.NC_TYPE \n");
        sql.append("        AND NC_TYPE_HIST.BUSINESS_UNIT IN (:buList) \n");
        sql.append("        AND NC_TYPE_HIST.TYPE_REV = NONCONFORM.NC_TYPE_REV \n");
        sql.append("LEFT JOIN G_PROJECT G_PROJECT " + lockString + " ON NONCONFORM.NC_PROJECT = G_PROJECT.PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buListWithParent ) \n");
        sql.append("        AND NC_TYPE_HIST.TYPE_REV = NONCONFORM.NC_TYPE_REV \n");
        sql.append("        AND NC_TYPE_HIST.BUSINESS_UNIT in ( :buList ) \n");
        sql.append("LEFT JOIN NC_HOLD_REL " + lockString + " ON NC_HOLD_REL.NCSN = NONCONFORM.NCSN AND NC_HOLD_REL.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT \n" );
        sql.append("LEFT JOIN G_LOCK_FILE " + lockString + " ON \n");
        sql.append("        G_LOCK_FILE.LOCK_SN = NONCONFORM.NCSN \n");
        sql.append("        AND G_LOCK_FILE.BUSINESS_UNIT IN (:buList) \n");
        sql.append("        AND G_LOCK_FILE.MODULE_CODE = 'NC' \n");
        sql.append("        AND G_LOCK_FILE.RECORD_LOCKED = 'T' \n");
        if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_D ") && isSupplierRestricted) {
            sql.append("LEFT JOIN NCLINE_D " + lockString + " ON NONCONFORM.NCSN = NCLINE_D.NCSN AND NCLINE_D.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT \n");
        }
        if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_C ") && isSupplierRestricted) {
            sql.append("LEFT JOIN NCLINE_C " + lockString + " ON NONCONFORM.NCSN = NCLINE_C.NCSN AND NCLINE_C.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT \n");
        }
        sql.append("WHERE NONCONFORM.BUSINESS_UNIT =  :businessUnit  \n");
        sql.append("AND  (NONCONFORM.NC_TYPE IN (:ncTypes)) \n");
        if (!isNull(customer) && !customer.isEmpty()) {
            sql.append("AND (NONCONFORM.CUSTOMER_NUMBER = :customer) \n");
        }
        if(isSupplierRestricted) {
            sql.append(" AND ( \n");
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("NONCONFORM", "NC_WHO_RESP",  siteCodeActivated, loginid, businessUnit));
            sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForTask("NONCONFORM", "NC_TASK_PLAN", "NCSN",
                    "ASSIGN_TO", "TASK_COMPLETE", "T", siteCodeActivated, loginid, businessUnit));
            sql.append(" OR ");
            sql.append(getNoCauseCodeCheckSqlForNcList());
            sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' and NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'C' and NCLINE_C.CA_CODE in " + getCauseCodeCheckSqlForNcList() + ")\n");
            sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' and NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'D' and NCLINE_D.CAUSE_CODE in " + getCauseCodeCheckSqlForNcList() + ")\n");
            sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'F' and (NCLINE_D.CAUSE_CODE in " + getCauseCodeCheckSqlForNcList() + ")\n" );
            sql.append(" OR (NCLINE_C.CA_CODE in " + getCauseCodeCheckSqlForNcList() + "))\n");
            sql.append(" )\n");
            sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "NONCONFORM", "NC_SUPPLIER", "SITE_CODE", siteCodeActivated));
        }
        for (String crit : qOptions.getCriteria()) {
            sql.append(crit);
            sql.append("\n");
        }

        if (!filterString.isEmpty()) {
            sql.append(" AND ( \n");
            sql.append(filterString);
            sql.append(" )\n");
        }
        sql.append(")");

        logger.debug( "getListNc: " + sql.toString() );
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }


    //TODO: Only Testing purpose. Remove this method.
    public List<NcSQMListDTO> testingAPI(QueryRequestDTO request) {
        StringBuilder sql = new StringBuilder(2048);
        String lockString = "WITH (NOLOCK)";
        CteQueryResponseDTO businessUnitsCte = PaginationUtilDAO.getBusinessUnitsCTE("BusinessUnits", lockString);
        CteQueryResponseDTO itemMasterCte = PaginationUtilDAO.getItemMastersCTE("ItemMasterInfo", lockString, "AM_AUDIT_TO_PN", "PART_NUMBER", true, businessUnitsCte.getCteName());

        sql.append("WITH \n");
        sql.append(businessUnitsCte.getQueryString() + ", \n");
        sql.append(itemMasterCte.getQueryString() + " \n");
        sql.append(" select * FROM NONCONFORM where NC_PN in (Select PART_NUMBER FROM " + itemMasterCte.getCteName() + ") \n");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        List<String> buList = new ArrayList<>();
        buList.add("ORA");
        query.setParameterList("buList", buList);
        List<Object[]> queryResponse = query.list();
        return new ArrayList<>();

    }


    public static CteQueryResponseDTO getProprietaryPartCheckCTE(String lockString) {
        StringBuilder sql = new StringBuilder(2048);
        String cteName = "ProprietaryPartCheck";
        sql.append(" " + cteName + " AS (\n" +
                "    SELECT DISTINCT nonc.NCSN\n" +
                "    FROM NONCONFORM nonc " + lockString + "\n" +
                "    INNER JOIN ItemMasterInfo IMI " + lockString + " ON nonc.NC_PN = IMI.PART_NUMBER\n" +
                "    WHERE IMI.PROPRIETARY = 'T'\n" +
                ")");

        CteQueryResponseDTO response = new CteQueryResponseDTO(sql.toString(), cteName);
        return response;
    }

    private CteQueryResponseDTO getCauseCodePortableParametersCTE(String lockString, String ncRecordsCte) {
        String cteName = "CauseCodeLineData";

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" " + cteName + " AS ( \n");
        sql.append(getCauseCodeFromLineTablesQueryString("NCLINE", "P", lockString, ncRecordsCte));
        sql.append("    UNION ALL \n");
        sql.append(getCauseCodeFromLineTablesQueryString("NCLINE_C", "C", lockString, ncRecordsCte));
        sql.append("    UNION ALL \n");
        sql.append(getCauseCodeFromLineTablesQueryString("NCLINE_D", "D", lockString, ncRecordsCte));
        sql.append(")");
        return new CteQueryResponseDTO(sql.toString(), cteName);
    }

    private String getCauseCodeFromLineTablesQueryString(String lineTable,
                                                                String tabCode,
                                                                String lockString,
                                                                String FinalResultsCte) {
        String fieldName = "NCLINE_C".equals(lineTable) ? "LINES.CA_CODE" : "LINES.CAUSE_CODE";

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT LINES.BUSINESS_UNIT, LINES.NCSN, \n");
        sql.append("    '" + tabCode + "' AS TAB_CODE, \n");
        sql.append("    " + fieldName + " AS CAUSE_CODE, \n");
        sql.append(" G_CAUSE_CODES.ALLOW_PORTAL_VIEW, \n");
        sql.append(" G_CAUSE_CODES.CHARGE_V \n");
        sql.append(" FROM " + lineTable + " LINES " + lockString + "\n");
        sql.append(" INNER JOIN G_CAUSE_CODES " + lockString + " ON \n");
        sql.append(" " + fieldName + " = G_CAUSE_CODES.CAUSE_CODE \n");
        sql.append(" AND LINES.BUSINESS_UNIT = G_CAUSE_CODES.BUSINESS_UNIT \n");
        sql.append("    WHERE \n");
        sql.append("        LINES.NCSN IN ( SELECT NCSN FROM " + FinalResultsCte + " " + lockString + ") \n");
        sql.append("        AND LINES.BUSINESS_UNIT = :businessUnit \n");
        String nullOrEmptyCheckSql = utilDAO.getFieldNameNullOrEmptyCheckSql(fieldName);
        sql.append(" AND " + nullOrEmptyCheckSql);

        return sql.toString();
    }

    public CteQueryResponseDTO getNcRecordsWithCauseCodeAccessCTE(String lockString, String causeCodeLineDataCte, String ncRecordsCte) {
        StringBuilder sql = new StringBuilder(2048);

        sql.append(" NcRecordsWithCauseCodeAccess AS ( \n");
        sql.append("    SELECT ncRecord.*, \n");
        sql.append("        CASE \n");
        sql.append("            WHEN ncRecord.TYPE_SR_RATE = 'T' THEN \n");
        sql.append("                CASE WHEN EXISTS (SELECT 1 FROM " + causeCodeLineDataCte + " causeCodeData " + lockString + " WHERE causeCodeData.NCSN = ncRecord.NCSN AND causeCodeData.TAB_CODE = ncRecord.SR_CAUSE_CODE_USED_FROM_TAB) \n");
        sql.append("                    THEN 1 \n");
        sql.append("                    ELSE 0 \n");
        sql.append("                END \n");
        sql.append("            ELSE \n");
        sql.append("                CASE WHEN EXISTS (SELECT 1 FROM " + causeCodeLineDataCte + " causeCodeData " + lockString + " WHERE causeCodeData.NCSN = ncRecord.NCSN) \n");
        sql.append("                    THEN 1 \n");
        sql.append("                    ELSE 0 \n");
        sql.append("                END \n");
        sql.append("        END AS has_cause_code_params, \n");
        sql.append("        CASE \n");
        sql.append("            WHEN ncRecord.TYPE_SR_RATE = 'T' THEN \n");
        sql.append("            CASE \n");
        sql.append("                WHEN EXISTS ( \n");
        sql.append("                    SELECT 1 \n");
        sql.append("                    FROM " + causeCodeLineDataCte + " causeCodeData " + lockString + " \n");
        sql.append("                    WHERE causeCodeData.NCSN = ncRecord.NCSN \n");
        sql.append("                        AND causeCodeData.TAB_CODE = ncRecord.SR_CAUSE_CODE_USED_FROM_TAB \n");
        sql.append("                        AND causeCodeData.ALLOW_PORTAL_VIEW = 'F' \n");
        sql.append("                        AND causeCodeData.CHARGE_V = 'F' \n");
        sql.append("                ) THEN 'F' \n");
        sql.append("                ELSE 'T' \n");
        sql.append("            END \n");
        sql.append("        ELSE \n");
        sql.append("            CASE \n");
        sql.append("                WHEN EXISTS ( \n");
        sql.append("                    SELECT 1 \n");
        sql.append("                    FROM " + causeCodeLineDataCte + " causeCodeData " + lockString + " \n");
        sql.append("                    WHERE causeCodeData.NCSN = ncRecord.NCSN \n");
        sql.append("                        AND causeCodeData.ALLOW_PORTAL_VIEW = 'F' \n");
        sql.append("                        AND causeCodeData.CHARGE_V = 'F' \n");
        sql.append("                ) THEN 'F' \n");
        sql.append("                ELSE 'T' \n");
        sql.append("            END \n");
        sql.append("        END AS allow_portable_view \n");


        sql.append("    FROM " + ncRecordsCte + " ncRecord " + lockString + " \n");
        sql.append("), \n");


        String cteName = "PermittedNcRecords";
        sql.append(" " + cteName + " AS ( \n");
        sql.append("    SELECT * \n");
        sql.append("    FROM NcRecordsWithCauseCodeAccess " + lockString + "\n");
        sql.append("    WHERE \n");
        sql.append("        (has_cause_code_params = 1 AND allow_portable_view = 'T') \n");
        sql.append("        OR (has_cause_code_params = 0 AND NcRecordsWithCauseCodeAccess.ALLOW_PORTAL_VIEW_WO_CAUSE = 'T') \n");
        sql.append(") \n");

        return new CteQueryResponseDTO(sql.toString(), cteName);
    }


    //TODO: remove this method
    public List<NcSQMListDTO> getListNc(Map<String, Set<String>> supplierSiteCodeMap, String customer, String businessUnit, List<String> businessUnitList, List<String> ncTypes, QueryOptionsDTO qOptions, int limit,
                                        List<String> buListWithParent, boolean isSupplierRestricted, boolean siteCodeActivated, String loginid) {

        logger.debug("getListNc dao start: " + Long.toString(System.currentTimeMillis()));

        List<NcSQMListDTO> response = new ArrayList<>();
        List<SelectDTO> selects = qOptions.getSelects();

        if (businessUnit != null && ncTypes != null) {
            StringBuilder sql = new StringBuilder(512);
            getSelectQueryForNcList(sql);
            // handle selection additions here
            for ( SelectDTO s : selects ) {
                sql.append(", \n");
                sql.append(s.getDbField());
                sql.append(" AS ");
                sql.append(s.getSelectAs());
            }
            sql.append(" \n");

            sql.append("FROM NONCONFORM \n");
            for (String join : qOptions.getJoins()) {
                sql.append(join);
                sql.append("\n");
            }
            sql.append("LEFT JOIN G_WORK_CENTER ON (G_WORK_CENTER.WORK_CENTER = NONCONFORM.WORK_CENTER AND G_WORK_CENTER.BUSINESS_UNIT IN (:buList)) \n");
            sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (NONCONFORM.NC_WHO_RESP ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append(" = AC_IDS1.LOGINID) \n");
            sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (NONCONFORM.NC_INSPECTOR = AC_IDS2.LOGINID) \n");
            sql.append("LEFT JOIN G_VENDOR ON (NONCONFORM.NC_SUPPLIER = G_VENDOR.V_NUMBER) \n");
            sql.append("        AND (G_VENDOR.BUSINESS_UNIT IN (:buList)) \n");
            sql.append("LEFT JOIN G_APPR_GROUPS G_APPR_GROUP ON (NONCONFORM.NC_WHO_RESP ");
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
                sql.append(" COLLATE SQL_Latin1_General_Cp1_CS_AS ");
            }
            sql.append(" = G_APPR_GROUP.APPROVAL_GROUP) \n");
            sql.append("        AND (G_APPR_GROUP.BUSINESS_UNIT IN (:buList)) \n");
            sql.append("LEFT JOIN G_CUSTOMER ON (NONCONFORM.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER) \n");
            sql.append("        AND (G_CUSTOMER.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT) \n");
            sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = NONCONFORM.NC_PN AND G_ITEM_MASTER.BUSINESS_UNIT IN (:buList) \n" );
            sql.append("LEFT JOIN NC_TYPE_HIST ON \n");
            sql.append("        NC_TYPE_HIST.TYPE_CODE = NONCONFORM.NC_TYPE \n");
            sql.append("        AND NC_TYPE_HIST.BUSINESS_UNIT IN (:buList) \n");
            sql.append("        AND NC_TYPE_HIST.TYPE_REV = NONCONFORM.NC_TYPE_REV \n");
            sql.append("LEFT JOIN G_PROJECT G_PROJECT ON NONCONFORM.NC_PROJECT = G_PROJECT.PROJECT AND G_PROJECT.BUSINESS_UNIT IN ( :buListWithParent ) \n");
            sql.append("        AND NC_TYPE_HIST.TYPE_REV = NONCONFORM.NC_TYPE_REV \n");
            sql.append("        AND NC_TYPE_HIST.BUSINESS_UNIT in ( :buList ) \n");
            sql.append("LEFT JOIN NC_HOLD_REL ON NC_HOLD_REL.NCSN = NONCONFORM.NCSN AND NC_HOLD_REL.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT \n" );
            sql.append("LEFT JOIN G_LOCK_FILE ON \n");
            sql.append("        G_LOCK_FILE.LOCK_SN = NONCONFORM.NCSN \n");
            sql.append("        AND G_LOCK_FILE.BUSINESS_UNIT IN (:buList) \n");
            sql.append("        AND G_LOCK_FILE.MODULE_CODE = 'NC' \n");
            sql.append("        AND G_LOCK_FILE.RECORD_LOCKED = 'T' \n");
            if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_D ") && isSupplierRestricted) {
                sql.append("LEFT JOIN NCLINE_D ON NONCONFORM.NCSN = NCLINE_D.NCSN AND NCLINE_D.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT \n");
            }
            if(!StringHelper.stringListHasSubstring(qOptions.getJoins(), "JOIN NCLINE_C ") && isSupplierRestricted) {
                sql.append("LEFT JOIN NCLINE_C ON NONCONFORM.NCSN = NCLINE_C.NCSN AND NCLINE_C.BUSINESS_UNIT = NONCONFORM.BUSINESS_UNIT \n");
            }
            sql.append("WHERE NONCONFORM.BUSINESS_UNIT =  :businessUnit  \n");
            sql.append("AND  (NONCONFORM.NC_TYPE IN (:ncTypes)) \n");
            if (!isNull(customer) && !customer.isEmpty()) {
                sql.append("AND (NONCONFORM.CUSTOMER_NUMBER = :customer) \n");
            }
            if(isSupplierRestricted) {
                sql.append(" AND ( \n");
                sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForModule("NONCONFORM", "NC_WHO_RESP",  siteCodeActivated, loginid, businessUnit));
                sql.append(utilDAO.getAssignToSuppApprLoginRelSqlForTask("NONCONFORM", "NC_TASK_PLAN", "NCSN",
                        "ASSIGN_TO", "TASK_COMPLETE", "T", siteCodeActivated, loginid, businessUnit));
                sql.append(" OR ");
                sql.append(getNoCauseCodeCheckSqlForNcList());
                sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' and NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'C' and NCLINE_C.CA_CODE in " + getCauseCodeCheckSqlForNcList() + ")\n");
                sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'T' and NC_TYPE_HIST.SR_CAUSE_CODE_USED_FROM_TAB = 'D' and NCLINE_D.CAUSE_CODE in " + getCauseCodeCheckSqlForNcList() + ")\n");
                sql.append(" OR (NC_TYPE_HIST.TYPE_SR_RATE = 'F' and (NCLINE_D.CAUSE_CODE in " + getCauseCodeCheckSqlForNcList() + ")\n" );
                sql.append(" OR (NCLINE_C.CA_CODE in " + getCauseCodeCheckSqlForNcList() + "))\n");
                sql.append(" )\n");
                sql.append(utilDAO.getSupplierRestrictSQL(supplierSiteCodeMap, "NONCONFORM", "NC_SUPPLIER", "SITE_CODE", siteCodeActivated));
            }
            for (String crit : qOptions.getCriteria()) {
                sql.append(crit);
                sql.append("\n");
            }
            sql.append(" ORDER BY NONCONFORM.NCSN");

            logger.debug( "getListNc: " + sql.toString() );

            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            if(limit > 0L) {
                query.setMaxResults(limit);
            }

            if (!isNull(customer) && !customer.isEmpty()) {
                query.setParameter("customer", customer);
            }
            if(ncTypes.isEmpty()) {
                ncTypes.add("");
            }
            query.setParameterList("ncTypes", ncTypes);
            query.setParameter("businessUnit", businessUnit);
            query.setParameterList("buList", businessUnitList);
            query.setParameterList("buListWithParent", buListWithParent);
            Map<String, List> vars = qOptions.getLists();
            for (String key : vars.keySet()) {
                query.setParameterList(key, vars.get(key));
            }
            Map<String, Date> dates = qOptions.getDates();
            for (String key : dates.keySet()) {
                query.setParameter(key, dates.get(key));
            }

            logger.debug("getListNc run query: " + Long.toString(System.currentTimeMillis()));

            List<Object[]> queryResponse = query.list();

            logger.debug("getListNc build dto: " + Long.toString(System.currentTimeMillis()));

            for (Object item[] : queryResponse) {
                NcSQMListDTO ncRecord = new NcSQMListDTO();
                ncRecord.setSiteCode((String) item[0]);
                ncRecord.setNcNumber((String) item[1]);
                ncRecord.setNcType((String) item[2]);
                ncRecord.setNcStatus((String) item[3]);
                ncRecord.setNcPartNumber((String) item[4]);
                ncRecord.setNcDateCreated((Date) item[5]);
                ncRecord.setNcDateClosed((Date) item[6]);
                ncRecord.setNcSummary((String) item[7]);
                ncRecord.setNcPo((String) item[8]);
                Long ncLn = (item[9] != null ? ((BigDecimal) item[9]).longValue() : null);
                ncRecord.setNcLn(ncLn);
                long ncsn = ((BigDecimal) item[10]).longValue();
                Long typeRev = (item[11] != null ? ((BigDecimal) item[11]).longValue() : null);
                ncRecord.setNcWhoResp((String) item[12]);
                Long relNum = ((item[13] != null) ? ((BigDecimal) item[13]).longValue() : null);
                ncRecord.setReleaseNum(relNum);
                ncRecord.setNcsn(ncsn);
                if (typeRev != null) {
                    ncRecord.setNcTypeRev(typeRev);
                }
                ncRecord.setNcSupplier((String) item[14]);
                ncRecord.setNcLotQty((BigDecimal) item[15]);
                ncRecord.setNcQtyNc((BigDecimal) item[16]);
                ncRecord.setNcInspector((String) item[17]);
                ncRecord.setNcPnRev((String) item[18]);
                ncRecord.setNcBuyer((String) item[19]);
                ncRecord.setNcRecNum((String) item[20]);
                ncRecord.setWorkOrder((String) item[21]);
                ncRecord.setNcCommodity((String) item[22]);
                ncRecord.setNcFactoryCode((String) item[23]);
                ncRecord.setNcLocation((String) item[24]);
                ncRecord.setNcContract((String) item[25]);
                ncRecord.setNcProject((String) item[26]);
                ncRecord.setNcPriority((String) item[27]);
                ncRecord.setNcProgramcode((String) item[28]);
                ncRecord.setNcRev((String) item[29]);
                ncRecord.setPlanner((String) item[30]);
                ncRecord.setManufacturer((String) item[31]);
                ncRecord.setLastEscLoginid((String) item[32]);
                ncRecord.setNextEscDate((Date) item[33]);
                ncRecord.setCustomerNumber((String) item[34]);
                ncRecord.setNcDateCca((Date) item[35]);
                ncRecord.setNcDatePre((Date) item[36]);
                ncRecord.setNcDateAppr((Date) item[37]);
                ncRecord.setDateModified((Date) item[38]);
                ncRecord.setDueDate((Date) item[39]);
                ncRecord.setNcDocumentPriority((String) item[40]);
                ncRecord.setCustomerNcnumber((String) item[41]);
                ncRecord.setAssignedToName(item[90] != null ? (String) item[90]: StringHelper.getConcatenatedString((String) item[42], (String) item[43]));
                ncRecord.setAuthorName(StringHelper.getConcatenatedString((String) item[44], (String) item[45]));
                ncRecord.setSupplierName((String) item[46]);
                ncRecord.setCustomerName((String) item[47]);
                ncRecord.setPartDescription((String) item[48]);
                ncRecord.setPartOnHold((String) item[49]);
                ncRecord.setCheckedInBy((String) item[50]);
                ncRecord.setDateCheckedIn((Date) item[51]);
                ncRecord.setCheckedOutBy((String) item[52]);
                ncRecord.setDateCheckedOut((Date) item[53]);
                ncRecord.setReleasedBy((String) item[54]);
                ncRecord.setDateReleased((Date) item[55]);
                ncRecord.setCheckedStatus((String) item[56]);
                String physAcct = ((String) item[57]);
                ncRecord.setPhysicalAccountability("T".equals(physAcct)? Boolean.TRUE: Boolean.FALSE);
                ncRecord.setDelayMin((item[58] != null ? ((Number)item[58]).longValue() : 0));
                ncRecord.setTypeSrRate((String) item[59]);
                ncRecord.setAllowPortalViewWoCause((String) item[60]);
                ncRecord.setNcPnCost((BigDecimal) item[61]);
                ncRecord.setPartExtendedCost((BigDecimal) item[62]);
                ncRecord.setWorkCenter((String) item[63]);
                ncRecord.setNcFailChain((String) item[64]);
                Long ncFailChainLvl = (item[65] != null ? ((BigDecimal) item[65]).longValue() : null);
                ncRecord.setNcFailChainLvl(ncFailChainLvl);
                ncRecord.setSplitFromNc((String) item[66]);
                ncRecord.setOperationCode((String) item[67]);
                ncRecord.setStepOrder(item[68] != null ? ((BigDecimal) item[68]).longValue() : null);
                ncRecord.setStepOrderSub(item[69] != null ? ((BigDecimal) item[69]).longValue() : null);
                ncRecord.setWorkCenterDesc((String) item[70]);
                ncRecord.setBusinessUnit((String) item[71]);
                ncRecord.setProprietary((String) item[72]);
                ncRecord.setCountryCode((String) item[73]);
                ncRecord.setBinLocationCode((String) item[74]);
                ncRecord.setLotNumber((String) item[75]);
                if (item[76] != null) {
                    ncRecord.setNcDateDis((Date) item[76]);
                }
                ncRecord.setProductGroup((String) item[77]);
                ncRecord.setProductSubgroup((String) item[78]);
                ncRecord.setOwner((String) item[79]);
                ncRecord.setNcQtyInsp((BigDecimal) item[80]);
                ncRecord.setSrCauseCodeUsedFromTab((String) item[81]);
                ncRecord.setNcProjectDesc((String) item[82]);
                ncRecord.setNcEndItemSn((String) item[83]);
                ncRecord.setNcModelNumber((String) item[84]);
                if (item[85] != null) {
                    ncRecord.setNcHold((String) item[85]);
                } else {
                    ncRecord.setNcHold("F");
                }
                ncRecord.setAppliesToMassProcess((String) item[86]);
                ncRecord.setAppliesToMassReverse((String) item[87]);
                ncRecord.setLockedBy((String) item[88]);
                ncRecord.setAssetNumber((String) item[89]);

                // additional fields?
                List<CustomDataDTO> addFields = new ArrayList<>();
                if ( selects.size() > 0 ) {
                    int i = 89;
                    for ( SelectDTO s : selects ) {
                        i++;
                        CustomDataDTO data = new CustomDataDTO();
                        data.setName(s.getSelectAs());
                        data.setDisplayName(s.getDisplayKey());
                        data.setCustomValue(item[i]);
                        addFields.add(data);
                    }
                }
                ncRecord.setAdditionalFields(addFields);
                response.add(ncRecord);
            }
        }
        logger.debug("getListNc dao done: " + Long.toString(System.currentTimeMillis()));

        return response;

    }

}
