// LINT_TAG A6BA9CB2C05D1072C182AB3A6F7A3500DAEE5D0AAB6A1FC6CC4857384836D029
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqRecordHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;

import static com.tiptech.tipqadatamodel.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

@Repository(value = "AdvProductQualityDAO")
@Transactional
public class AdvProductQualityDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(AdvProductQualityDAO.class);

    @Autowired
    private SessionFactory sessionFactory;


    public List<ApqListResultDTO> getApqList(List<String> suppliers, String customer, String businessUnit, List<String> buList, List<String> apqTypes, QueryOptionsDTO qOptions, int limit) {

        List<ApqListResultDTO> response = new ArrayList<>();
        List<SelectDTO> selects = qOptions.getSelects();

        if (businessUnit != null) {
            StringBuilder sql = new StringBuilder(512);
            sql.append("SELECT APQ_RECORD.APQSN, \n");
            sql.append("    APQ_RECORD.APQNUMBER, \n");
            sql.append("    APQ_RECORD.APQ_STATUS, \n");
            sql.append("    APQ_RECORD.APQ_SUMMARY, \n");
            sql.append("    APQ_RECORD.APQ_DATE_CREAT, \n");
            sql.append("    APQ_RECORD.APQ_INSPECTOR, \n");
            sql.append("    AC_IDS2.FIRSTNAME AS AUTHOR_FIRSTNAME,\n");
            sql.append("    AC_IDS2.LASTNAME AS AUTHOR_LASTNAME, \n");
            sql.append("    APQ_RECORD.APQ_WHO_RESP, \n");
            sql.append("    AC_IDS1.FIRSTNAME AS ASSIGNED_TO_FIRSTNAME, \n");
            sql.append("    AC_IDS1.LASTNAME AS ASSIGNED_TO_LASTNAME, \n");
            sql.append("    APQ_RECORD.APQ_PN, \n");
            sql.append("    G_ITEM_MASTER.PART_DESC, \n");
            sql.append("    APQ_RECORD.APQ_PN_REV, \n");
            sql.append("    APQ_RECORD.APQ_MODEL_NUMBER, \n");
            sql.append("    APQ_RECORD.CUSTOMER_NUMBER, \n");
            sql.append("    G_CUSTOMER.CUSTOMER_NAME, \n");
            sql.append("    APQ_RECORD.SALES_ORDER_NUMBER, \n");
            sql.append("    APQ_RECORD.SALES_ORDER_LINE_NUMBER, \n");
            sql.append("    APQ_RECORD.APQ_SUPPLIER, \n");
            sql.append("    G_VENDOR.V_NAME, \n");
            sql.append("    APQ_RECORD.SITE_CODE, \n");
            sql.append("    APQ_RECORD.APQ_SUP_PN, \n");
            sql.append("    APQ_RECORD.APQ_PO, \n");
            sql.append("    APQ_RECORD.APQ_LN, \n");
            sql.append("    APQ_RECORD.RELEASE_NUM, \n");
            sql.append("    APQ_RECORD.APQ_DRAW_NUM, \n");
            sql.append("    APQ_RECORD.APQ_DRAW_REV, \n");
            sql.append("    APQ_RECORD.APQ_CONTRACT, \n");
            sql.append("    APQ_RECORD.APQ_PROJECT, \n");
            sql.append("    APQ_RECORD.APQ_PRIORITY, \n");
            sql.append("    APQ_RECORD.APQ_PROGRAMCODE, \n");
            sql.append("    APQ_RECORD.APQ_PART_CRITICALITY, \n");
            sql.append("    APQ_RECORD.PRODUCT_GROUP, \n");
            sql.append("    APQ_RECORD.PRODUCT_SUBGROUP, \n");
            sql.append("    APQ_RECORD.MFG_PART_NUMBER, \n");
            sql.append("    APQ_RECORD.PLANNER, \n");
            sql.append("    APQ_RECORD.APQ_BUYER, \n");
            sql.append("    APQ_RECORD.NEXT_ESC_DATE, \n");
            sql.append("    APQ_RECORD.LAST_ESC_LOGINID, \n");
            sql.append("    APQ_RECORD.APQ_REV, \n");
            sql.append("    APQ_RECORD.APQ_TYPE, \n");
            sql.append("    APQ_RECORD.TYPE_REV, \n");
            sql.append("    APQ_RECORD.REVISION, \n");
            sql.append("    APQ_RECORD.WHO_MODIFIED, \n");
            sql.append("    APQ_RECORD.DATE_MODIFIED, \n");
            sql.append("    APQ_RECORD.BUSINESS_UNIT \n");

            // handle selection additions here
            for(SelectDTO s : selects) {
                sql.append(", \n");
                sql.append(s.getDbField());
                sql.append(" AS ");
                sql.append(s.getSelectAs());
            }
            sql.append(" \n");

            sql.append("FROM APQ_RECORD \n");
            for ( String join : qOptions.getJoins() ) {
                sql.append(join);
                sql.append("\n");
            }
            sql.append("LEFT JOIN AC_IDS AC_IDS1 ON (APQ_RECORD.APQ_WHO_RESP = AC_IDS1.LOGINID) \n");
            sql.append("LEFT JOIN AC_IDS AC_IDS2 ON (APQ_RECORD.APQ_INSPECTOR = AC_IDS2.LOGINID) \n");
            sql.append("LEFT JOIN G_VENDOR ON (APQ_RECORD.APQ_SUPPLIER = G_VENDOR.V_NUMBER) \n");
            sql.append("        AND (G_VENDOR.BUSINESS_UNIT IN (APQ_RECORD.BUSINESS_UNIT, '')) \n");
            sql.append("LEFT JOIN G_CUSTOMER ON (APQ_RECORD.CUSTOMER_NUMBER = G_CUSTOMER.CUSTOMER_NUMBER) \n");
            sql.append("        AND (G_CUSTOMER.BUSINESS_UNIT IN (APQ_RECORD.BUSINESS_UNIT, '')) \n");
            sql.append("LEFT JOIN G_ITEM_MASTER ON G_ITEM_MASTER.PART_NUMBER = APQ_RECORD.APQ_PN AND G_ITEM_MASTER.BUSINESS_UNIT IN ( :buList ) \n" );
            sql.append("WHERE (APQ_RECORD.APQ_TYPE IN (:apqTypes)) \n");
            if ( !StringHelper.stringListHasSubstring(qOptions.getCriteria(),"APQ_RECORD.APQ_STATUS")  &&
                    !StringHelper.stringListHasSubstring(qOptions.getCriteria(),"APQ_RECORD.APQNUMBER =")
            ) {
                sql.append("AND (APQ_RECORD.APQ_STATUS <> 'VD') \n");
            }
            sql.append("AND (APQ_RECORD.BUSINESS_UNIT = :businessUnit) \n");
            if (suppliers != null && !suppliers.isEmpty()){
                sql.append("AND (APQ_RECORD.APQ_SUPPLIER IN (:apqSupplier)) \n");
            }
            if (!isNull(customer) && !customer.isEmpty()) {
                sql.append("AND (APQ_RECORD.CUSTOMER_NUMBER = :customer) \n");
            }

            for ( String crit : qOptions.getCriteria() ) {
                sql.append(crit);
                if (!crit.isEmpty()) {
                    sql.append("\n");
                }
            }
            sql.append("ORDER BY APQ_RECORD.APQSN \n");
            logger.debug("getAPQList: " + sql.toString());

            Session session = sessionFactory.getCurrentSession();
            NativeQuery query = session.createNativeQuery(sql.toString());
            if(limit > 0L) {
                query.setMaxResults(limit);
            }

            if (suppliers != null && !suppliers.isEmpty() ) {
                query.setParameterList("apqSupplier", suppliers);
            }

            if(!isNull(customer) && !customer.isEmpty()) {
                query.setParameter("customer", customer);
            }

            if(apqTypes.isEmpty()){
                apqTypes.add("");
            }

            query.setParameterList("apqTypes", apqTypes);
            query.setParameter("businessUnit", businessUnit);
            query.setParameterList("buList", buList);

            Map<String, List> vars = qOptions.getLists();
            for ( String key : vars.keySet() ) {
                query.setParameterList(key, vars.get(key));
            }

            Map<String, Date> dates = qOptions.getDates();
            for ( String key : dates.keySet() ) {
                query.setParameter(key, dates.get(key));
            }

            List<Object[]> queryResponse = query.list();

            for (Object item[] : queryResponse) {
                response.add(new ApqListResultDTO(item));
            }
        }
        return response;
    }

    public ApqRecord getApqRecordByApqSn(long apqsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getApqRecordByApqSn(session, apqsn, businessUnit);
    }

    public ApqRecord getApqRecordByApqSn(Session session, long apqsn, String businessUnit) {
        List<QueryCondition> queryConditionList = new ArrayList<>();
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "apqsn", apqsn));
        queryConditionList.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        ApqRecord response = querySingle(session, ApqRecord.class, queryConditionList);
        if(response != null) {
            session.detach(response);
        }
        return response;
    }

    public void updateApqRecord(Session session, ApqRecord apqRecord) {
        ZNextId zNextIdApq;
        if(apqRecord.getApqsn() == 0){
            zNextIdApq = getNext("APQ_RECORD", apqRecord.getBusinessUnit(), "APQSN");
            apqRecord.setApqsn(zNextIdApq.getNextId());
            String apqnumber = apqRecord.getApqType() + getPaddedApqsn(apqRecord.getApqsn());
            apqRecord.setApqnumber(apqnumber);
        }
        ApqRecordHist apqRecordHist = new ApqRecordHist();
        copyProperties(apqRecord, apqRecordHist);
        session.saveOrUpdate(apqRecord);
        session.save(apqRecordHist);
    }

    private String getPaddedApqsn(long aApqsn) {
        String apqsn = String.valueOf(aApqsn);
        String paddedApqsn = "00000000".substring(apqsn.length()) + apqsn;
        return paddedApqsn;
    }
}
