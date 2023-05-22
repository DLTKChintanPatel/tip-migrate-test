// LINT_TAG 505A590975E1780917D590469D12CF1FC7005295B0D3683A5CB69A420468B548
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.RiCriteriaUsageDTO;
import com.tiptech.tipqadatamodel.dto.RiCriteriaUsageListResponseDTO;
import com.tiptech.tipqadatamodel.dto.UserSkillLevelAccessInfo;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Order;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import javax.persistence.criteria.Subquery;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author Paul
 */
@Repository(value = "RiCriteriaDAO")
@Transactional
public class RiCriteriaDAO extends BaseDAO{
    final static Logger logger = LogManager.getLogger(RiCriteriaDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private DateUtils dateUtils;
    
    public RiCriteria getRiCriteria(long critSn, long critRev, List<String> busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
        Root<RiCriteria> root = criteria.from(RiCriteria.class);
        criteria.select(root).where(
                builder.in(root.get("businessUnit")).value(busUnit),
                builder.equal(root.get("critSn"), critSn),
                builder.equal(root.get("critRev"), critRev)
        );
        List<RiCriteria> critList = session.createQuery(criteria).getResultList();
        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }
    
    public RiCriteria getRiSpecCriteria(String critCode, String busUnit, long riCriteriaPk) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
        Root<RiCriteria> root = criteria.from(RiCriteria.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("critCode"), critCode),
                builder.equal(root.get("RStatus"), "A"),
                builder.equal(root.get("riCriteriaPk"), riCriteriaPk)
        );
        List<RiCriteria> critList = session.createQuery(criteria).getResultList();
        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }

    public  RiCriteria getRiSpecCriteriaByRequest(RiCriteria requestData) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
        Root<RiCriteria> root = criteria.from(RiCriteria.class);

        List<Predicate> predicates = new ArrayList<>(3);
        predicates.add(builder.in(root.get("businessUnit")).value(requestData.getBusinessUnit()));
        predicates.add(builder.in(root.get("RStatus")).value("A"));

        if(!isNullorEmpty(requestData.getCritCode())){
            predicates.add(builder.equal(root.get("critCode"), requestData.getCritCode()));
        }

        if(!isNullorEmpty(requestData.getPartNumber())){
            predicates.add(builder.equal(root.get("partNumber"), requestData.getPartNumber()));
        }

        if(!isNullorEmpty(requestData.getPartRevision())){
            predicates.add(builder.equal(root.get("partRevision"), requestData.getPartRevision()));
        }

        if(!isNullorEmpty(requestData.getSupplier())){
            predicates.add(builder.equal(root.get("supplier"), requestData.getSupplier()));
        }

        if(!isNullorEmpty(requestData.getSiteCode())){
            predicates.add(builder.equal(root.get("siteCode"), requestData.getSiteCode()));
        }

        if(!isNullorEmpty(requestData.getManufacturer())){
            predicates.add(builder.equal(root.get("manufacturer"), requestData.getManufacturer()));
        }

        if(requestData.getPoLine() != null){
            predicates.add(builder.equal(root.get("poLine"), requestData.getPoLine()));
        }

        if(!isNullorEmpty(requestData.getPoNumber())){
            predicates.add(builder.equal(root.get("poNumber"), requestData.getPoNumber()));
        }

        if(!isNullorEmpty(requestData.getCustomerNumber())){
            predicates.add(builder.equal(root.get("customerNumber"), requestData.getCustomerNumber()));
        }

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiCriteria> critList = session.createQuery(criteria).getResultList();
        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }
    
    public RiCriteria getRiSpecCriteria(String critCode, String busUnit, long riCriteriaPk, String RStatus) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
        Root<RiCriteria> root = criteria.from(RiCriteria.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("critCode"), critCode),
                builder.equal(root.get("RStatus"), RStatus),
                builder.equal(root.get("riCriteriaPk"), riCriteriaPk)
        );
        List<RiCriteria> critList = session.createQuery(criteria).getResultList();
        if(!critList.isEmpty()) {
            return critList.get(0);
        }
        return null;
    }

    // TODO this is NativeSQL version, need to get CriteriaBuilder approach to work, see following commented out method
    public List<RiCriteria> getRiSpecificCriteriaList(String critCode, Date revisedDateFrom, Date revisedDateTo, String partNumber, String partRevision, String supplier, String siteCode, String manufacturer, String poNumber, Long poLine, String customer, String rStatus,
                                                      String revisedBy, String skillLevel, String accountability, List<String> businessUnitList, String machineDataDeviceId){
        List<RiCriteria> responseList = null;
        try {
            Session session = sessionFactory.getCurrentSession();

            StringBuilder sql = new StringBuilder(2048);

            sql.append("SELECT RIC.* \n");
            sql.append("FROM RI_CRITERIA RIC \n");
            sql.append("WHERE RIC.CRIT_REV = (SELECT MAX(RICIN.CRIT_REV) FROM RI_CRITERIA RICIN WHERE RICIN.CRIT_SN = RIC.CRIT_SN AND RICIN.BUSINESS_UNIT = RIC.BUSINESS_UNIT) \n");

            if (!isNullorEmpty(critCode)) {
                if (critCode.contains("%") || critCode.contains("_")) {
                    sql.append("AND RIC.CRIT_CODE LIKE :critCode \n");
                } else {
                    sql.append("AND RIC.CRIT_CODE = :critCode \n");
                }
            }

            if (!isNullorEmpty(partNumber)) {
                if (partNumber.contains("%") || partNumber.contains("_")) {
                    sql.append("AND RIC.PART_NUMBER LIKE :partNumber \n");
                } else {
                    sql.append("AND RIC.PART_NUMBER = :partNumber \n");
                }
            }

            if (!isNullorEmpty(machineDataDeviceId)) {
                if (machineDataDeviceId.contains("%") || machineDataDeviceId.contains("_")) {
                    sql.append("AND RIC.MACHINE_DATA_DEVIDE_ID LIKE :machineDataDeviceId \n");
                } else {
                    sql.append("AND RIC.MACHINE_DATA_DEVIDE_ID = :machineDataDeviceId \n");
                }
            }

            if (!isNullorEmpty(partRevision)) {
                if (partRevision.contains("%") || partRevision.contains("_")) {
                    sql.append("AND RIC.PART_REVISION LIKE :partRevision \n");
                } else {
                    sql.append("AND RIC.PART_REVISION = :partRevision \n");
                }
            }

            if (!isNullorEmpty(supplier)) {
                if (supplier.contains("%") || supplier.contains("_")) {
                    sql.append("AND RIC.SUPPLIER LIKE :supplier \n");
                } else {
                    sql.append("AND RIC.SUPPLIER = :supplier \n");
                }
            }

            if (!isNullorEmpty(siteCode)) {
                if (siteCode.contains("%") || siteCode.contains("_")) {
                    sql.append("AND RIC.SITE_CODE LIKE :siteCode \n");
                } else {
                    sql.append("AND RIC.SITE_CODE = :siteCode \n");
                }
            }

            if (!isNullorEmpty(manufacturer)) {
                if (manufacturer.contains("%") || manufacturer.contains("_")) {
                    sql.append("AND RIC.MANUFACTURER LIKE :manufacturer \n");
                } else {
                    sql.append("AND RIC.MANUFACTURER = :manufacturer \n");
                }
            }

            if (!isNullorEmpty(poNumber)) {
                if (poNumber.contains("%") || poNumber.contains("_")) {
                    sql.append("AND RIC.PO_NUMBER LIKE :poNumber \n");
                } else {
                    sql.append("AND RIC.PO_NUMBER = :poNumber \n");
                }
            }

            if (!isNull(poLine)) {
                sql.append("AND RIC.PO_LINE = :poLine \n");
            }


            if (!isNullorEmpty(revisedBy)) {
                if (revisedBy.contains("%") || revisedBy.contains("_")) {
                    sql.append("AND RIC.WHO_MODIFIED LIKE :revisedBy \n");
                } else {
                    sql.append("AND RIC.WHO_MODIFIED = :revisedBy \n");
                }
            }

            if (!isNullorEmpty(skillLevel)) {
                if (skillLevel.contains("%") || skillLevel.contains("_")) {
                    sql.append("AND RIC.SKILL_LEVEL LIKE :skillLevel \n");
                } else {
                    sql.append("AND RIC.SKILL_LEVEL = :skillLevel \n");
                }
            }

            if (!isNullorEmpty(customer)) {
                if (customer.contains("%") || customer.contains("_")) {
                    sql.append("AND RIC.CUSTOMER_NUMBER LIKE :customer \n");
                } else {
                    sql.append("AND RIC.CUSTOMER_NUMBER = :customer \n");
                }
            }

            if (!isNullorEmpty(rStatus)) {
                sql.append("AND RIC.R_STATUS = :rStatus \n");
            }

            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                sql.append("AND RIC.BUSINESS_UNIT IN ( :businessUnitList ) \n");
            }

            if(!isNullorEmpty((accountability))) {
                sql.append("AND RIC.ACCOUNTABILITY = :accountability \n");
            }

            if(revisedDateFrom != null) {
                sql.append("AND RIC.CRIT_DATE >= :revisedDateFrom \n");
            }

            if(revisedDateTo != null){
                sql.append("AND RIC.CRIT_DATE < :revisedDateTo \n");
            }

            sql.append("AND RIC.CRIT_CODE <> 'DFLT' \n");
            logger.debug(sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.addEntity(RiCriteria.class);

            //Add parameters in:
            if (!isNullorEmpty(critCode)) {
                query.setParameter("critCode", critCode);
            }
            if (!isNullorEmpty(partNumber)) {
                query.setParameter("partNumber", partNumber);
            }
            if (!isNullorEmpty(machineDataDeviceId)) {
                query.setParameter("machineDataDeviceId", machineDataDeviceId);
            }
            if (!isNullorEmpty(partRevision)) {
                query.setParameter("partRevision", partRevision);
            }
            if (!isNullorEmpty(supplier)) {
                query.setParameter("supplier", supplier);
            }
            if (!isNullorEmpty(siteCode)) {
                query.setParameter("siteCode", siteCode);
            }
            if (!isNullorEmpty(manufacturer)) {
                query.setParameter("manufacturer", manufacturer);
            }
            if (!isNullorEmpty(poNumber)) {
                query.setParameter("poNumber", poNumber);
            }
            if (!isNull(poLine)) {
                query.setParameter("poLine", poLine);
            }
            if (!isNullorEmpty(revisedBy)) {
                query.setParameter("revisedBy", revisedBy);
            }
            if (!isNullorEmpty(skillLevel)) {
                query.setParameter("skillLevel", skillLevel);
            }
            if (!isNullorEmpty(customer)) {
                query.setParameter("customer", customer);
            }
            if (!isNullorEmpty(rStatus)) {
                query.setParameter("rStatus", rStatus);
            }
            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                query.setParameterList("businessUnitList", businessUnitList);
            }
            if(!isNullorEmpty((accountability))) {
                query.setParameter("accountability", accountability);
            }
            if(revisedDateFrom != null) {
                query.setParameter("revisedDateFrom", revisedDateFrom);
            }
            if(revisedDateTo != null){
                query.setParameter("revisedDateTo", DateUtils.truncate(dateUtils.addDay(revisedDateTo, 1)));
            }
            responseList = query.list();

        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return responseList;

    }

    //Method for API Call to get RI Specific Criteria List and Memo Text
    // TODO this is NativeSQL version, need to get CriteriaBuilder approach to work, see following commented out method
    public List<RiCriteria> getRiSpecificCriteriaListAndMemoText(String critCode, Date revisedDateFrom, Date revisedDateTo, String partNumber, String partRevision, String supplier, String siteCode, String manufacturer, String poNumber, Long poLine, String customer, String rStatus,
                                                      String revisedBy, String skillLevel, String accountability, List<String> businessUnitList, String machineDataDeviceId) {
        ArrayList<RiCriteria> response = null;
        try {
            Session session = sessionFactory.getCurrentSession();

            StringBuilder sql = new StringBuilder(2048);

            sql.append("SELECT RIC.CRIT_SN,\n" +
                    "RIC.PART_NUMBER,\n" +
                    "RIC.PART_REVISION,\n" +
                    "RIC.SUPPLIER,\n" +
                    "RIC.MANUFACTURER,\n" +
                    "RIC.PO_NUMBER,\n" +
                    "RIC.PO_LINE,\n" +
                    "RIC.CRIT_CODE,\n" +
                    "RIC.CRIT_DESC,\n" +
                    "RIC.CRIT_REV,\n" +
                    "RIC.AQL,\n" +
                    "RIC.MEASUREMENT_REQ,\n" +
                    "RIC.PLAN_CODE,\n" +
                    "RIC.CRIT_DATE,\n" +
                    "RIC.WHO_MODIFIED,\n" +
                    "RIC.SAMPLE_SIZE,\n" +
                    "RIC.SPEC_MIN,\n" +
                    "RIC.TARGET,\n" +
                    "RIC.SPEC_MAX,\n" +
                    "RIC.UNITS2,\n" +
                    "RIC.FIRSTARTICLE,\n" +
                    "RIC.ENGINEERING,\n" +
                    "RIC.LOT_BY_LOT,\n" +
                    "RIC.PERIODIC_INSP,\n" +
                    "RIC.CLASSIFICATION,\n" +
                    "RIC.INSPECTION_LEVEL,\n" +
                    "RIC.DISPLAY_ORDER,\n" +
                    "RIC.SKILL_LEVEL,\n" +
                    "RIC.INST_MTSN,\n" +
                    "RIC.PERCENT_QTY,\n" +
                    "RIC.APPLIES_TO_CERTIFY,\n" +
                    "RIC.SOURCE_INSP,\n" +
                    "RIC.R_STATUS,\n" +
                    "RIC.SPC_CRIT_SN,\n" +
                    "RIC.ATTACHMENT_GRP,\n" +
                    "RIC.BUSINESS_UNIT,\n" +
                    "RIC.PERIOD_TYPE,\n" +
                    "RIC.FREQUENCY_TYPE,\n" +
                    "RIC.FREQUENCY,\n" +
                    "RIC.QUANTITY_TYPE,\n" +
                    "RIC.QUANTITY,\n" +
                    "RIC.DATE_EXPIRES,\n" +
                    "RIC.DATE_NEXT_LOAD,\n" +
                    "RIC.QUANTITY_COUNT,\n" +
                    "RIC.APPROVED_BY,\n" +
                    "RIC.DATE_APPROVED,\n" +
                    "RIC.CRIT_STATUS,\n" +
                    "RIC.ACCOUNTABILITY,\n" +
                    "RIC.REFERENCE_LOCATION,\n" +
                    "RIC.ATTACHMENT_GRP_TEMPLATE,\n" +
                    "RIC.NEGATIVE_TOLERANCE,\n" +
                    "RIC.BILATERAL_TOLERANCE,\n" +
                    "RIC.POSITIVE_TOLERANCE,\n" +
                    "RIC.MEASUREMENT_TYPE,\n" +
                    "RIC.TOLERANCE_TYPE,\n" +
                    "RIC.PRELOAD_QTY_TYPE,\n" +
                    "RIC.NUMBER_ROWS_PER_PIECE,\n" +
                    "RIC.ATTACHMENT_GRP_VIEWABLE,\n" +
                    "RIC.GDT_PRIMARY,\n" +
                    "RIC.GDT_DESCRIPTION,\n" +
                    "RIC.TOOL_NUMBERS_REQUIRED,\n" +
                    "RIC.MINIMUM_NUMBER_TOOLS_REQUIRED,\n" +
                    "RIC.COMPONENT_PART_NUMBER,\n" +
                    "RIC.ALLOW_ATTRIBUTE_SPECS,\n" +
                    "RIC.HOST_MRP_TYPE,\n" +
                    "RIC.HOST_LAST_IMPORT_DATE,\n" +
                    "RIC.SITE_CODE,\n" +
                    "RIC.CUSTOMER_NUMBER,\n" +
                    "RIC.HOST_ORGANIZATION,\n" +
                    "RIC.DEFECT_LOCATION,\n" +
                    "RIC.RI_CRITERIA_PK,\n" +
                    "RIC.MIN_DECIMAL_PRECISION,\n" +
                    "RIC.MACHINE_CAPABLE,\n" +
                    "RIC.MACHINE_DATA_RETRIEVAL_METHOD,\n" +
                    "RIC.MACHINE_DATA_DEVICE_ID,\n" +
                    "RIC.MACHINE_DATA_TEST_NAME,\n" +
                    "RMT.MEMO_TEXT \n");
            sql.append("FROM RI_CRITERIA RIC \n");
            sql.append("INNER JOIN RI_MEMO_TEXT RMT ON RMT.MTSN =RIC.INST_MTSN \n");
            sql.append("WHERE RIC.CRIT_REV = (SELECT MAX(RICIN.CRIT_REV) FROM RI_CRITERIA RICIN WHERE RICIN.CRIT_SN = RIC.CRIT_SN AND RICIN.BUSINESS_UNIT = RIC.BUSINESS_UNIT) \n");

            if (!isNullorEmpty(critCode)) {
                if (critCode.contains("%") || critCode.contains("_")) {
                    sql.append("AND RIC.CRIT_CODE LIKE :critCode \n");
                } else {
                    sql.append("AND RIC.CRIT_CODE = :critCode \n");
                }
            }

            if (!isNullorEmpty(partNumber)) {
                if (partNumber.contains("%") || partNumber.contains("_")) {
                    sql.append("AND RIC.PART_NUMBER LIKE :partNumber \n");
                } else {
                    sql.append("AND RIC.PART_NUMBER = :partNumber \n");
                }
            }

            if (!isNullorEmpty(machineDataDeviceId)) {
                if (machineDataDeviceId.contains("%") || machineDataDeviceId.contains("_")) {
                    sql.append("AND RIC.MACHINE_DATA_DEVIDE_ID LIKE :machineDataDeviceId \n");
                } else {
                    sql.append("AND RIC.MACHINE_DATA_DEVIDE_ID = :machineDataDeviceId \n");
                }
            }

            if (!isNullorEmpty(partRevision)) {
                if (partRevision.contains("%") || partRevision.contains("_")) {
                    sql.append("AND RIC.PART_REVISION LIKE :partRevision \n");
                } else {
                    sql.append("AND RIC.PART_REVISION = :partRevision \n");
                }
            }

            if (!isNullorEmpty(supplier)) {
                if (supplier.contains("%") || supplier.contains("_")) {
                    sql.append("AND RIC.SUPPLIER LIKE :supplier \n");
                } else {
                    sql.append("AND RIC.SUPPLIER = :supplier \n");
                }
            }

            if (!isNullorEmpty(siteCode)) {
                if (siteCode.contains("%") || siteCode.contains("_")) {
                    sql.append("AND RIC.SITE_CODE LIKE :siteCode \n");
                } else {
                    sql.append("AND RIC.SITE_CODE = :siteCode \n");
                }
            }

            if (!isNullorEmpty(manufacturer)) {
                if (manufacturer.contains("%") || manufacturer.contains("_")) {
                    sql.append("AND RIC.MANUFACTURER LIKE :manufacturer \n");
                } else {
                    sql.append("AND RIC.MANUFACTURER = :manufacturer \n");
                }
            }

            if (!isNullorEmpty(poNumber)) {
                if (poNumber.contains("%") || poNumber.contains("_")) {
                    sql.append("AND RIC.PO_NUMBER LIKE :poNumber \n");
                } else {
                    sql.append("AND RIC.PO_NUMBER = :poNumber \n");
                }
            }

            if (!isNull(poLine)) {
                sql.append("AND RIC.PO_LINE = :poLine \n");
            }


            if (!isNullorEmpty(revisedBy)) {
                if (revisedBy.contains("%") || revisedBy.contains("_")) {
                    sql.append("AND RIC.WHO_MODIFIED LIKE :revisedBy \n");
                } else {
                    sql.append("AND RIC.WHO_MODIFIED = :revisedBy \n");
                }
            }

            if (!isNullorEmpty(skillLevel)) {
                if (skillLevel.contains("%") || skillLevel.contains("_")) {
                    sql.append("AND RIC.SKILL_LEVEL LIKE :skillLevel \n");
                } else {
                    sql.append("AND RIC.SKILL_LEVEL = :skillLevel \n");
                }
            }

            if (!isNullorEmpty(customer)) {
                if (customer.contains("%") || customer.contains("_")) {
                    sql.append("AND RIC.CUSTOMER_NUMBER LIKE :customer \n");
                } else {
                    sql.append("AND RIC.CUSTOMER_NUMBER = :customer \n");
                }
            }

            if (!isNullorEmpty(rStatus)) {
                sql.append("AND RIC.R_STATUS = :rStatus \n");
            }

            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                sql.append("AND RIC.BUSINESS_UNIT IN ( :businessUnitList ) \n");
            }

            if (!isNullorEmpty((accountability))) {
                sql.append("AND RIC.ACCOUNTABILITY = :accountability \n");
            }

            if (revisedDateFrom != null) {
                sql.append("AND RIC.CRIT_DATE >= :revisedDateFrom \n");
            }

            if (revisedDateTo != null) {
                sql.append("AND RIC.CRIT_DATE < :revisedDateTo \n");
            }

            sql.append("AND RIC.CRIT_CODE <> 'DFLT' \n");
            logger.debug(sql.toString());

            NativeQuery query = session.createNativeQuery(sql.toString());

            //Add parameters in:
            if (!isNullorEmpty(critCode)) {
                query.setParameter("critCode", critCode);
            }
            if (!isNullorEmpty(partNumber)) {
                query.setParameter("partNumber", partNumber);
            }
            if (!isNullorEmpty(machineDataDeviceId)) {
                query.setParameter("machineDataDeviceId", machineDataDeviceId);
            }
            if (!isNullorEmpty(partRevision)) {
                query.setParameter("partRevision", partRevision);
            }
            if (!isNullorEmpty(supplier)) {
                query.setParameter("supplier", supplier);
            }
            if (!isNullorEmpty(siteCode)) {
                query.setParameter("siteCode", siteCode);
            }
            if (!isNullorEmpty(manufacturer)) {
                query.setParameter("manufacturer", manufacturer);
            }
            if (!isNullorEmpty(poNumber)) {
                query.setParameter("poNumber", poNumber);
            }
            if (!isNull(poLine)) {
                query.setParameter("poLine", poLine);
            }
            if (!isNullorEmpty(revisedBy)) {
                query.setParameter("revisedBy", revisedBy);
            }
            if (!isNullorEmpty(skillLevel)) {
                query.setParameter("skillLevel", skillLevel);
            }
            if (!isNullorEmpty(customer)) {
                query.setParameter("customer", customer);
            }
            if (!isNullorEmpty(rStatus)) {
                query.setParameter("rStatus", rStatus);
            }
            if (businessUnitList != null && !businessUnitList.isEmpty()) {
                query.setParameterList("businessUnitList", businessUnitList);
            }
            if (!isNullorEmpty((accountability))) {
                query.setParameter("accountability", accountability);
            }
            if (revisedDateFrom != null) {
                query.setParameter("revisedDateFrom", revisedDateFrom);
            }
            if (revisedDateTo != null) {
                query.setParameter("revisedDateTo", DateUtils.truncate(dateUtils.addDay(revisedDateTo, 1)));
            }
            //  responseList = query.list();
            List<Object[]> qlist = query.list();

            response = new ArrayList<>();
            for (Object item[] : qlist) {
                RiCriteria obj = new RiCriteria();
                obj.setCritSn((item[0] != null) ? ((BigDecimal) item[0]).longValue() : null);
                obj.setPartNumber((item[1] != null) ? ((String) item[1]) :null );
                obj.setPartRevision((item[2] != null) ? ((String) item[2]) :null );
                obj.setSupplier((item[3] != null) ? ((String) item[3]) :null );
                obj.setManufacturer((item[4] != null) ? ((String) item[4]) :null );
                obj.setPoNumber((item[5] != null) ? ((String) item[5]) :null );
                obj.setPoLine((item[6] != null) ? ((BigDecimal) item[6]).longValue() : null);
                obj.setCritCode((item[7] != null) ? ((String) item[7]) :null );
                obj.setCritDesc((item[8] != null) ? ((String) item[8]) :null );
                obj.setCritRev((item[9] != null) ? ((BigDecimal) item[9]).longValue() : null);
                obj.setAql((item[10] != null) ? ((BigDecimal) item[10]) : null);
                obj.setMeasurementReq((item[11] != null) ? ((String) item[11]) :null );
                obj.setPlanCode((item[12] != null) ? ((String) item[12]) :null );
                obj.setCritDate((item[13] != null) ? (Date) item[13] : null);
                obj.setWhoModified((item[14] != null) ? ((String) item[14]) :null );
                obj.setSampleSize((item[15] != null) ? ((BigDecimal) item[15]).longValue() : null);
                obj.setSpecMin((item[16] != null) ? ((BigDecimal) item[16]) : null);
                obj.setTarget((item[17] != null) ? ((BigDecimal) item[17]) : null);
                obj.setSpecMax((item[18] != null) ? ((BigDecimal) item[18]) : null);
                obj.setUnits2((item[19] != null) ? ((String) item[19]) :null );
                obj.setFirstarticle((item[20] != null) ? ((String) item[20]) :null );
                obj.setEngineering((item[21] != null) ? ((String) item[21]) :null );
                obj.setLotByLot((item[22] != null) ? ((String) item[22]) :null );
                obj.setPeriodicInsp((item[23] != null) ? ((String) item[23]) :null );
                obj.setClassification((item[24] != null) ? ((String) item[24]) :null );
                obj.setInspectionLevel((item[25] != null) ? ((String) item[25]) :null );
                obj.setDisplayOrder((item[26] != null) ? ((BigDecimal) item[26]).longValue() : null);
                obj.setSkillLevel((item[27] != null) ? ((String) item[27]) :null );
                obj.setInstMtsn((item[28] != null) ? ((BigDecimal) item[28]).longValue() : null);
                obj.setPercentQty((item[29] != null) ? ((BigDecimal) item[29]).longValue() : null);
                obj.setAppliesToCertify((item[30] != null) ? ((String) item[30]) :null );
                obj.setSourceInsp((item[31] != null) ? ((String) item[31]) :null );
                obj.setRStatus((item[32] != null) ? ((String) item[32]) :null );
                obj.setSpcCritSn((item[33] != null) ? ((BigDecimal) item[33]).longValue() : null);
                obj.setAttachmentGrp((item[34] != null) ? ((BigDecimal) item[34]).longValue() : null);
                obj.setBusinessUnit((item[35] != null) ? ((String) item[35]) :null );
                obj.setPeriodType((item[36] != null) ? ((String) item[36]) :null );
                obj.setFrequencyType((item[37] != null) ? ((String) item[37]) :null );
                obj.setFrequency((item[38] != null) ? ((BigDecimal) item[38]).longValue() : null);
                obj.setQuantityType((item[39] != null) ? ((String) item[39]) :null );
                obj.setQuantity((item[40] != null) ? ((BigDecimal) item[40]) : null);
                obj.setDateExpires((item[41] != null) ? (Date) item[41] : null);
                obj.setDateNextLoad((item[42] != null) ? (Date) item[42] : null);
                obj.setQuantityCount((item[43] != null) ? ((BigDecimal) item[43]) : null);
                obj.setApprovedBy((item[44] != null) ? ((String) item[44]) :null );
                obj.setDateApproved((item[45] != null) ? (Date) item[45] : null);
                obj.setCritStatus((item[46] != null) ? ((String) item[46]) :null );
                obj.setAccountability((item[47] != null) ? ((String) item[47]) :null );
                obj.setReferenceLocation((item[48] != null) ? ((String) item[48]) :null );
                obj.setAttachmentGrpTemplate((item[49] != null) ? ((BigDecimal) item[49]).longValue() : null);
                obj.setNegativeTolerance((item[50] != null) ? ((BigDecimal) item[50]) : null);
                obj.setBilateralTolerance((item[51] != null) ? ((BigDecimal) item[51]) : null);
                obj.setPositiveTolerance((item[52] != null) ? ((BigDecimal) item[52]) : null);
                obj.setMeasurementReq((item[53] != null) ? ((String) item[53]) :null );
                obj.setToleranceType((item[54] != null) ? ((String) item[54]) :null );
                obj.setPreloadQtyType((item[55] != null) ? ((String) item[55]) :null );
                obj.setNumberRowsPerPiece((item[56] != null) ? ((BigDecimal) item[56]).longValue() : null);
                obj.setAttachmentGrpViewable((item[57] != null) ? ((BigDecimal) item[57]).longValue() : null);
                obj.setGdtPrimary((item[58] != null) ? ((String) item[58]) :null );
                obj.setGdtDescription((item[59] != null) ? ((String) item[59]) :null );
                obj.setToolNumbersRequired((item[60] != null) ? ((String) item[60]) :null );
                obj.setMinimumNumberToolsRequired((item[61] != null) ? ((BigDecimal) item[61]).longValue() : null);
                obj.setComponentPartNumber((item[62] != null) ? ((String) item[62]) :null );
                obj.setAllowAttributeSpecs((item[63] != null) ? ((String) item[63]) :null );
                obj.setHostMrpType((item[64] != null) ? ((String) item[64]) :null );
                obj.setHostLastImportDate((item[65] != null) ? (Date) item[65] : null);
                obj.setSiteCode((item[66] != null) ? ((String) item[66]) :null );
                obj.setCustomerNumber((item[67] != null) ? ((String) item[67]) :null );
                obj.setHostOrganization((item[68] != null) ? ((String) item[68]) :null );
                obj.setDefectLocation((item[69] != null) ? ((String) item[69]) :null );
                obj.setRiCriteriaPk((item[70] != null) ? ((BigDecimal) item[70]).longValue() : null);
                obj.setMinimumDecimalPrecision((item[71] != null) ? ((BigDecimal) item[71]).longValue() : null);
                obj.setInstText((item[76] != null) ? ((String) item[76]) :null );
                obj.setMachineCapable((item[72] != null) ? ((String) item[72]) :null );
                obj.setMachineDataRetrievalMethod((item[73] != null) ? ((String) item[73]) :null );
                obj.setMachineDataDeviceId((item[74] != null) ? ((String) item[74]) :null );
                obj.setMachineDataTestName((item[75] != null) ? ((String) item[75]) :null );
                response.add(obj);
            }
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }
        return response;
    }


    public List<RiCriteria> getRiSpecificCriteriaHistory(Long critSn, String critCode, String businessUnit){
        List<RiCriteria> responseList = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
            Root<RiCriteria> root = criteria.from(RiCriteria.class);
            final List<Predicate> predicates = new ArrayList<>();
            if(!isNull(critSn)) {
                predicates.add(builder.equal(root.get("critSn"), critSn));
            }
            if(!isNullorEmpty(critCode)) {
                predicates.add(builder.equal(root.get("critCode"), critCode));
            }
            predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
            criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            List<Order> orderList = new ArrayList<>();
            orderList.add(builder.desc(root.get("critRev")));
            criteria.orderBy(orderList);
            responseList = session.createQuery(criteria).getResultList();
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return responseList;
    }
    
    public RiCriteria getRiSpecCriteriaMaxRevRecord(String critCode, String businessUnit){
        RiCriteria response = null;
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<RiCriteria> criteriaQuery = builder.createQuery(RiCriteria.class);
            Subquery<Long> subquery = criteriaQuery.subquery(Long.class);
            Root<RiCriteria> root = criteriaQuery.from(RiCriteria.class);
            Root<RiCriteria> subRoot = criteriaQuery.from(RiCriteria.class);
            List<Predicate> predicates = new ArrayList<>();

            predicates.add(builder.equal(subRoot.get("critCode"), critCode));
            predicates.add(builder.equal(subRoot.get("businessUnit"), businessUnit));
            subquery.select(builder.max(subRoot.get("critRev"))).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

            predicates = new ArrayList<>();
            predicates.add(builder.equal(root.get("critCode"), critCode));
            predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
            predicates.add(builder.equal(root.get("critRev"), subquery));

            criteriaQuery.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
            response = session.createQuery(criteriaQuery).uniqueResult();
            return response;
        } catch (Exception ex) {
            logger.error("Unable to load all fields from the database.", ex);
        }

        return response;
    }
    
    public void saveUpdateRiSpecCriteria( RiCriteria riSpecCriteria, boolean isNew, List<RiCritRequiredTools> requiredToolsList) throws Exception {
        ZNextId zNextIdRiCrit = null;
        if (isNew && (riSpecCriteria.getCritSn() == null || riSpecCriteria.getCritSn().equals(0L))) {
            zNextIdRiCrit = getNext("RI_CRITERIA", riSpecCriteria.getBusinessUnit(), "CRIT_SN");
            riSpecCriteria.setCritSn(zNextIdRiCrit.getNextId());
        }
        
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout( 1000 );
            if(isNew){
                session.save( riSpecCriteria );
            }
            else{
                session.update( riSpecCriteria );
            }

            if(!isNull(requiredToolsList) && !requiredToolsList.isEmpty()){
                saveRequiredToolList(session, riSpecCriteria, requiredToolsList);
            }

            tx.commit();
            session.close();
        } catch ( Exception e ) {
            if ( tx != null ) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }
         
    public List<Object[]> getSpecCritUsageList(String critCode, long critSn, List<String> businessUnitList){
        List<Object[]> response = null;
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT DISTINCT RI_RECORD.RISN,\n" +
            "                RI_RECORD.RECEIVER_NUM,\n" +
            "                RI_RECORD.INSP_STATUS,\n" +
            "                RI_RECORD.DATE_REC,\n" +
            "                RI_RECORD.DATE_INSP,\n" +
            "                RI_RECORD.DATE_COMPLETED,\n" +
            "                RI_RECORD.INSP_BY,\n" +
            "                RI_RECORD.SUPPLIER,\n" +
            "                RI_RECORD.SITE_CODE,\n" +
            "                RI_RECORD.PART_NUMBER,\n" +
            "                RI_RESULT.ORIGINATING_BUSINESS_UNIT,\n" +
            "                RI_RESULT.CRIT_CODE,\n" +
            "                RI_RESULT.CRIT_REV\n" +
            "  FROM RI_RECORD, RI_RESULT\n" +
            " WHERE     RI_RECORD.RISN = RI_RESULT.RISN\n" +
            "       AND RI_RECORD.BUSINESS_UNIT = RI_RESULT.BUSINESS_UNIT\n" +
            "       AND RI_RESULT.crit_code = :critCode \n" +
            "       AND RI_RESULT.crit_sn = :critSn \n" +
            "       AND (RI_RESULT.BUSINESS_UNIT IN (:businessUnitList))");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameterList("businessUnitList", businessUnitList);
        query.setParameter("critSn", critSn);
        query.setParameter("critCode", critCode);
        response = query.list();
        
        return response;
    }
    
    
    public RiCriteria getRiSpecificCrit(String critCode, String partNumber, String supplier, String partRevision, String customerNumber, String siteCode, String manufacturer, String poNumber, Long poLine, String businessUnit, List<String> businessUnitList){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT * \n");
//        if(useHistory){
//            sql.append( " FROM IP_CRITERIA_HIST WHERE CRIT_CODE <> 'DFLT' \n" );
//        }
//        else{
        sql.append( " FROM RI_CRITERIA WHERE CRIT_CODE <> 'DFLT' \n" );
        sql.append(this.getRiSpecCritQueryString( partNumber, supplier, partRevision, customerNumber, siteCode, manufacturer, poNumber, poLine));
        if(!isNull(businessUnitList) && businessUnitList.size() > 0) {
            sql.append( " BUSINESS_UNIT IN (:businessUnit) ");
        } else {
            sql.append( " BUSINESS_UNIT = :businessUnit ");
        }
        sql.append(" AND CRIT_REV = (").append("SELECT MAX(CRIT_REV) FROM RI_CRITERIA WHERE CRIT_CODE <> 'DFLT' \n");
        sql.append(this.getRiSpecCritQueryString( partNumber, supplier, partRevision, customerNumber, siteCode, manufacturer, poNumber, poLine));
        if(!isNull(businessUnitList) && businessUnitList.size() > 0) {
            sql.append( " BUSINESS_UNIT IN (:businessUnit) ").append(")");
        } else {
            sql.append( " BUSINESS_UNIT = :businessUnit ").append(")");
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        //Add parameters in:
        if(!isNull(businessUnitList) && businessUnitList.size() > 0) {
            query.setParameterList("businessUnit", businessUnitList);
        } else {
            query.setParameter("businessUnit", businessUnit);
        }

         if ( !isNullorEmpty( supplier ) ) {
            query.setParameter( "supplier", supplier );
        }
        if ( poLine != null ) {
            query.setParameter( "poLine", poLine );
        }
        if ( !isNullorEmpty(poNumber) ) {
            query.setParameter( "poNumber", poNumber );
        }
        if ( !isNullorEmpty( partNumber ) ) {
            query.setParameter( "partNumber", partNumber);
        }
        if ( !isNullorEmpty( partRevision ) ) {
            query.setParameter( "partRevision", partRevision );
        }
        if ( !isNullorEmpty( critCode ) ) {
            query.setParameter( "critCode", critCode );
        }
        if ( !isNullorEmpty( customerNumber ) ) {
            query.setParameter( "customerNumber", customerNumber );
        }
        if ( !isNullorEmpty( siteCode) ) {
            query.setParameter( "siteCode", siteCode );
        }
        if ( !isNullorEmpty( manufacturer) ) {
            query.setParameter( "manufacturer", manufacturer );
        }
        query.addEntity(RiCriteria.class);
        //Execute query and get response:
//        if(useHistory){
//            List<IpCriteriaHi> ipCritListHist = query.list();
//            response.setIpCriteriaHistList(ipCritListHist);
//        }
//        else{
            // Keep from bad data causing errors
            RiCriteria riCriteria = null;
            List<RiCriteria> critList = query.list();
            if(!isNull(critList) && critList.size() > 0) {
                riCriteria = critList.get(0);
            }
            //RiCriteria riCriteria = (RiCriteria) query.uniqueResult();
//        }
        
        return riCriteria;
    }
    
    private StringBuilder getRiSpecCritQueryString(String partNumber, String supplier, String partRevision, String customerNumber, String siteCode, String manufacturer, String poNumber, Long poLine){
        StringBuilder sql = new StringBuilder(2048);

//        }
        

        sql.append(" AND  ((CRIT_CODE = :critCode))  AND ");

  

        if(!isNullorEmpty(partNumber)){
            sql.append(" ((PART_NUMBER = :partNumber) or ");
        }
        else{
            sql.append(" ( ");
        }
        sql.append(" (PART_NUMBER is null)  or  (PART_NUMBER = '') or (PART_NUMBER = 'N/A')) AND ");

        if(!isNullorEmpty(supplier)){
            sql.append(" ( (SUPPLIER = :supplier) or ");
        }
        else{
            sql.append(" ( ");
        }
        sql.append(" (SUPPLIER is null)  or  (SUPPLIER = '') or (SUPPLIER = 'N/A')) AND ");

        if(!isNullorEmpty(partRevision)){
            sql.append(" ((PART_REVISION = :partRevision) or ");
        }
        else{
            sql.append(" ( ");
        }
        sql.append(" (PART_REVISION is null)  or  (PART_REVISION = '') or (PART_REVISION = 'N/A')) AND ");
        
        if(!isNullorEmpty(customerNumber)){
            sql.append(" ((CUSTOMER_NUMBER = :customerNumber) or ");
        }
        else{
            sql.append(" ( ");
        }
        sql.append(" (CUSTOMER_NUMBER is null)  or  (CUSTOMER_NUMBER = '') or (CUSTOMER_NUMBER = 'N/A')) AND ");
        
        if(!isNullorEmpty(siteCode)){
            sql.append(" ((SITE_CODE = :siteCode) or ");
        }
        else{
            sql.append("( ");
        }
        sql.append(" (SITE_CODE is null)  or  (SITE_CODE = '') or (SITE_CODE = '')) AND");
        
        if(!isNullorEmpty(manufacturer)){
            sql.append(" ((MANUFACTURER = :manufacturer) or ");
        }
        else{
            sql.append("( ");
        }
        sql.append(" (MANUFACTURER is null)  or  (MANUFACTURER = '') or (MANUFACTURER = 'N/A')) AND");
        
        if(poLine != null){
            sql.append(" ((PO_LINE = :poLine) or ");
        }
        else{
            sql.append("( ");
        }
        sql.append(" (PO_LINE is null)  or  (PO_LINE = 0)) AND");
        
        if(!isNullorEmpty(poNumber)){
            sql.append(" ((PO_NUMBER = :poNumber) or ");
        }
        else{
            sql.append("( ");
        }
        sql.append(" (PO_NUMBER is null)  or  (PO_NUMBER = '') or (PO_NUMBER = 'N/A')) AND");
        
        return sql;
    }
    
    public RiSetup getRiSetup ( String businessUnit ) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder( 200 );
        sb.append( " SELECT * " );
        sb.append( " FROM RI_SETUP A" );
        sb.append( " WHERE A.RISETUP_SN = " );
        sb.append( " (SELECT MAX(B.RISETUP_SN) " );
        sb.append( "  FROM RI_SETUP B" );
        sb.append( "  WHERE (B.BUSINESS_UNIT =:BUSINESS_UNIT)) " );
        sb.append( " and a.business_unit = :BUSINESS_UNIT " );

        NativeQuery query = session.createNativeQuery( sb.toString() );
        query.addEntity( RiSetup.class );
        query.setParameter( "BUSINESS_UNIT", businessUnit );

        RiSetup ipSetup = (RiSetup) query.uniqueResult();
        return ipSetup;
    }
    
    public RiCriteriaUsageListResponseDTO getRiCriteriaUsage(List<String> businessUnitList, String critCode, long critSn){
        StringBuilder sb = new StringBuilder( 256 );

        sb.append( "SELECT DISTINCT ri_record.RISN,\n" +
        "                ri_record.RECEIVER_NUM,\n" +
        "                ri_record.INSP_STATUS,\n" +
        "                ri_record.DATE_INSP,\n" +
        "                ri_record.DATE_REC,\n" +
        "                ri_record.DATE_COMPLETED,\n" +
        "                ri_record.WHO_RESP,\n" +
        "                ri_record.SUPPLIER,\n" +
        "                ri_record.SITE_CODE,\n" +
        "                ri_record.PART_NUMBER,\n" +
        "                ri_record.BUSINESS_UNIT,\n" +
        "                ri_result.CRIT_CODE,\n" +
        "                ri_result.CRIT_REV\n" +
        "  FROM ri_record, RI_RESULT\n" +
        " WHERE     ri_record.RISN = RI_RESULT.RISN\n" +
        "       AND ri_record.BUSINESS_UNIT = RI_RESULT.BUSINESS_UNIT\n" +
        "       AND RI_RESULT.crit_code = :critCode \n" +
        "       AND RI_RESULT.crit_sn = :critSn \n" +
        "       AND (RI_RESULT.BUSINESS_UNIT IN (:businessUnitList))" );

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery( sb.toString() );

        query.setParameterList( "businessUnitList", businessUnitList );
        query.setParameter( "critCode", critCode );
        query.setParameter( "critSn", critSn );

        List<Object[]> queryList = query.list();
        RiCriteriaUsageListResponseDTO response = new RiCriteriaUsageListResponseDTO();
        List<RiCriteriaUsageDTO> critUsageList = new ArrayList<>();
        for(Object[] element: queryList){
            RiCriteriaUsageDTO record = new RiCriteriaUsageDTO(element);
            critUsageList.add(record);
        }
        response.setCriteriaUsageList(critUsageList);
        return response;
    }
    
    public RiCriteria getRiCriteria(long critSn, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCriteria> criteria = builder.createQuery(RiCriteria.class);
        Root<RiCriteria> root = criteria.from(RiCriteria.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("critSn"), critSn),
                builder.equal(root.get("RStatus"), "A")
        );
        List<RiCriteria> critList = session.createQuery(criteria).getResultList();
        
        if(!critList.isEmpty()) {
            RiCriteria riCriteria = critList.get(0);
            session.evict(riCriteria);
            return critList.get(0);
        }
        return null;
    }

    public List<UserSkillLevelAccessInfo> getRequiredSkillLevelList(String critCode, Long risn, List<String> businessUnits, String loginId) throws SQLException {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT RI_RESULT.SKILL_LEVEL, \n" +
                        "  G_INSP_SKILL_LEVEL.SKILL_DESC, \n" +
                        "  G_SKILLS_TO_EMP.DATE_SKILL_OBTAINED, \n" +
                        "  G_SKILLS_TO_EMP.DATE_SKILL_EXPIRES, \n" +
                        "  G_SKILLS_TO_EMP.DATE_EXTENDED \n" +
            "FROM RI_RESULT \n" +
            "LEFT JOIN G_SKILLS_TO_EMP \n" +
            "ON RI_RESULT.SKILL_LEVEL    = G_SKILLS_TO_EMP.SKILL_LEVEL \n" +
            "AND RI_RESULT.BUSINESS_UNIT = G_SKILLS_TO_EMP.BUSINESS_UNIT \n" +
            "AND G_SKILLS_TO_EMP.R_STATUS  = 'A' "+
            "AND G_SKILLS_TO_EMP.LOGINID            = :loginId \n" +
            "LEFT JOIN G_INSP_SKILL_LEVEL \n" +
            "ON RI_RESULT.SKILL_LEVEL      = G_INSP_SKILL_LEVEL.SKILL_LEVEL \n" +
            "AND RI_RESULT.BUSINESS_UNIT   = G_INSP_SKILL_LEVEL.BUSINESS_UNIT \n" +
            "WHERE RI_RESULT.BUSINESS_UNIT IN (:businessUnit) \n" +
            "AND RI_RESULT.RI_RESULT_PK = :risn \n" +
            "AND RI_RESULT.SKILL_LEVEL IS NOT NULL \n " );
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.MSSQL)) {
            sql.append("    AND RI_RESULT.SKILL_LEVEL <> '' \n ");
        }
        sql.append("    AND RI_RESULT.CRIT_CODE  = :critCode ");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnit", businessUnits);
        query.setParameter("critCode", critCode);
        query.setParameter("risn", risn);
        query.setParameter("loginId", loginId);
        List<Object[]> queryResult = query.list(); 
        Date today =  dateUtils.getCurrentUTCDate();
        List<UserSkillLevelAccessInfo> response = new ArrayList<>();
        for(Object[] element : queryResult){
            UserSkillLevelAccessInfo record = new UserSkillLevelAccessInfo(element, today);
            response.add(record);
        }
        return response;
    }

    public List<RiCritRequiredTools> getRiCriteriaReqToolList(String critCode, long critRev, long critSn, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "critRev", critRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "critSn", critSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<RiCritRequiredTools> response = queryList(RiCritRequiredTools.class, conditions);
        return response;
    }

    public List<RiCritRequiredTools> getRiMultiCriteriaReqToolList(List<String> critCodeList, List<Long> critRevList, List<Long> critSnList, String businessUnit){
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "critCode", critCodeList));
        conditions.add(new QueryCondition(ConditionType.IN, "critRev", critRevList));
        conditions.add(new QueryCondition(ConditionType.IN, "critSn", critSnList));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        List<RiCritRequiredTools> response = queryList(RiCritRequiredTools.class, conditions);
        return response;
    }

    public RiCriteria getRiSpecificCritForImport(String critCode, String partNumber, String supplier, String partRevision, String customerNumber, String siteCode, String manufacturer, String poNumber, Long poLine, String businessUnit){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT * \n");
        sql.append( " FROM RI_CRITERIA WHERE CRIT_CODE <> 'DFLT' \n" );
        sql.append(this.getRiSpecCritQueryString( partNumber, supplier, partRevision, customerNumber, siteCode, manufacturer, poNumber, poLine));
        sql.append( " BUSINESS_UNIT = :businessUnit ");
        sql.append(" AND CRIT_REV = (").append("SELECT MAX(CRIT_REV) FROM RI_CRITERIA WHERE CRIT_CODE <> 'DFLT' \n");
        sql.append(" AND R_STATUS = 'A' AND CRIT_STATUS = 'A' \n");
        sql.append(this.getRiSpecCritQueryString( partNumber, supplier, partRevision, customerNumber, siteCode, manufacturer, poNumber, poLine)).append(")");
        sql.append( " BUSINESS_UNIT = :businessUnit ").append(")");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
         if ( !isNullorEmpty( supplier ) ) {
            query.setParameter( "supplier", supplier );
        }
        if ( poLine != null ) {
            query.setParameter( "poLine", poLine );
        }
        if ( !isNullorEmpty(poNumber) ) {
            query.setParameter( "poNumber", poNumber );
        }
        if ( !isNullorEmpty( partNumber ) ) {
            query.setParameter( "partNumber", partNumber);
        }
        if ( !isNullorEmpty( partRevision ) ) {
            query.setParameter( "partRevision", partRevision );
        }
        if ( !isNullorEmpty( critCode ) ) {
            query.setParameter( "critCode", critCode );
        }
        if ( !isNullorEmpty( customerNumber ) ) {
            query.setParameter( "customerNumber", customerNumber );
        }
        if ( !isNullorEmpty( siteCode) ) {
            query.setParameter( "siteCode", siteCode );
        }
        if ( !isNullorEmpty( manufacturer) ) {
            query.setParameter( "manufacturer", manufacturer );
        }
        query.addEntity(RiCriteria.class);

        RiCriteria riCriteria = (RiCriteria) query.uniqueResult();
       
        return riCriteria;
    }
    
    public List<RiCriteria> getRiCriteriaForGenericIntf (String critCode, String businessUnit, String partNumber,
            String partRevision, String supplier, String siteCode, String manufacturer, String poNumber, Long poLine) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", critCode));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        
        if(!isNullorEmpty(partNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        }
        
        if(!isNullorEmpty(partRevision)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "partRevision", partRevision));
        }
        
        if(!isNullorEmpty(supplier)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
        }
        
        if(!isNullorEmpty(siteCode)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        }
        
        if(!isNullorEmpty(manufacturer)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "manufacturer", manufacturer));
        }
        
        if(!isNullorEmpty(poNumber)) {
            conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", poNumber));
        }
        
        if(poLine != null) {
            conditions.add(new QueryCondition(ConditionType.EQ, "poLine", poLine));
        }
        
        List<RiCriteria> recordList = queryList(RiCriteria.class, conditions);
        return recordList;
    }

    public void saveRiSpecCriteria(Session session, RiCriteria riSpecCriteria, List<RiCritRequiredTools> requiredToolsList) {
        if (isNull(riSpecCriteria.getCritSn()) || riSpecCriteria.getCritSn() == 0L) {
            ZNextId zNextIdRiCrit = getNext("RI_CRITERIA", riSpecCriteria.getBusinessUnit(), "CRIT_SN");
            riSpecCriteria.setCritSn(zNextIdRiCrit.getNextId());
        }
        if (!isNull(requiredToolsList) && !requiredToolsList.isEmpty()) {
            saveRequiredToolList(session, riSpecCriteria, requiredToolsList);
        }
        session.save(riSpecCriteria);
    }

    public List<RiCriteria> getRiSpecificCritByCritSnList(Session session, List<Long> critSnList, String businessUnit){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT * \n");
        sql.append(" FROM RI_CRITERIA ric \n" );
        sql.append("   WHERE CRIT_SN in :critSnList \n" );
        sql.append("    AND CRIT_REV = (SELECT MAX(CRIT_REV) FROM RI_CRITERIA ric2\n");
        sql.append("                    WHERE ric.CRIT_SN = ric2.CRIT_SN)\n");
        sql.append( "   AND BUSINESS_UNIT = :businessUnit \n" );
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameterList("critSnList", critSnList);
        query.addEntity(RiCriteria.class);

        List<RiCriteria> riCriteriaList =  query.list();

        return riCriteriaList;
    }

    private void saveRequiredToolList(Session session, RiCriteria riSpecCriteria, List<RiCritRequiredTools> requiredToolsList) {
            for(RiCritRequiredTools item: requiredToolsList){
                item.setCritCode(riSpecCriteria.getCritCode());
                item.setCritSn(riSpecCriteria.getCritSn());
                item.setCritRev(riSpecCriteria.getCritRev());
                item.setBusinessUnit(riSpecCriteria.getBusinessUnit());
                session.save(item);
            }
    }
    
}
