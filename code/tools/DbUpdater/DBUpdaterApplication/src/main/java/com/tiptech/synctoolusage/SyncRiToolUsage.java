package com.tiptech.synctoolusage;

import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.ProjectDAO;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import com.tiptech.tipqadatamodel.domain.GProject;
import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.RiToolUsageDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.util.GetSessionFactoryForConfiguration;
import com.tiptech.dbupdaterapplication.utils.StringUtils;
import com.tiptech.util.ZNextIdGenerator;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import static java.util.Objects.isNull;

public class SyncRiToolUsage {
    private SessionFactory sessionFactory;
    private Session session;

    /*
    * Due to a defect in RI, many RI Tool Usage records were not populated in GT Master Usage.
    * This method syncs those old data.
    * */
    public void syncOldData(ConnectionSettings connectionSettings) throws Exception {
        sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
        try {
            session = sessionFactory.openSession();
            List<GtMasterUsage> gtMasterUsageList = new ArrayList<>();
            List<RiToolUsageDTO> outOfSyncDataList = this.fetchOutOfSyncData();
            for (RiToolUsageDTO outOfSyncData : outOfSyncDataList) {
                RiRecord riRecord = this.getRiRecord(outOfSyncData.getBusinessUnit(), outOfSyncData.getRisn());
                String contract = this.getContract(riRecord.getWdsProject(), riRecord.getBusinessUnit());
                String deptNum = this.getDeptNum(riRecord.getWhoModified(), riRecord.getBusinessUnit());
                gtMasterUsageList.add(this.createGtMasterUsageRecord(outOfSyncData, riRecord, contract, deptNum));
            }
            this.saveGtMasterUsage(gtMasterUsageList);
        } finally {
            session.close();
            sessionFactory.close();
        }
    }

    private List<RiToolUsageDTO> fetchOutOfSyncData() throws Exception {
        String sql = """
                SELECT
                	RRTU.USAGE_SN, RRTU.RISN, RRTU.TOOL_NUM, RRTU.CRIT_CODE, RRTU.CRIT_TYPE, RRTU.CRIT_SN, RRTU.LOGINID, RRTU.DATE_USED,
                	RRTU.BUSINESS_UNIT, RRTU.REVISION, RRTU.REASON_MODIFIED, RRTU.RI_RESULT_TOOL_USAGE_PK, GT.TOOL_NUM_DESC, GT.TOOL_FAMILY
                FROM RI_RESULT_TOOL_USAGE RRTU
                LEFT JOIN RI_RECORD RI ON RI.BUSINESS_UNIT = RRTU.BUSINESS_UNIT AND RI.RISN = RRTU.RISN
                LEFT JOIN GT_MASTER GT ON RRTU.BUSINESS_UNIT = GT.BUSINESS_UNIT AND RRTU.TOOL_NUM = GT.TOOL_NUM
                LEFT JOIN GT_MASTER_USAGE GMU ON GMU.BUSINESS_UNIT=RRTU.BUSINESS_UNIT AND RRTU.RISN = GMU.MODULE_SN
                WHERE
                	RI.INSP_STATUS = 'C'
                	AND GMU.MODULE_SN IS NULL
                ORDER BY RI.DATE_COMPLETED ASC
                """;
        NativeQuery query = session.createNativeQuery(sql);
        List<RiToolUsageDTO> response = new ArrayList<>();
        List<Object[]> queryResponseList = query.list();
        for (Object[] queryResponse : queryResponseList) {
            response.add(new RiToolUsageDTO(queryResponse));
        }
        return response;
    }

    private String getContract(String project, String businessUnit) {
        if(StringUtils.isNullOrEmpty(project)) {
            return null;
        }
        ProjectDAO projectDAO = new ProjectDAO();
        GProject projectObj = projectDAO.getProject(session, project, Collections.singletonList(businessUnit));
        if (!isNull(projectObj)) {
            return projectObj.getContract();
        }
        return null;
    }



    private String getDeptNum(String loginId, String businessUnit) throws Exception {
        if(StringUtils.isNullOrEmpty(loginId)) {
            return null;
        }
        BusinessUnitDAO businessUnitDAO = new BusinessUnitDAO();
        AcIdsBum acIdsBum = businessUnitDAO.getAcIdsBum(session, loginId, businessUnit);
        if (!isNull(acIdsBum)) {
            return acIdsBum.getDeptNum();
        }
        return null;
    }

    private GtMasterUsage createGtMasterUsageRecord(RiToolUsageDTO riToolUsageDTO, RiRecord riRecord, String contract, String deptNum) throws SQLException {
        GtMasterUsage gtMasterUsage = new GtMasterUsage();

        gtMasterUsage.setModule("RI");
        gtMasterUsage.setContract(contract);
        gtMasterUsage.setDeptNumber(deptNum);

        gtMasterUsage.setModuleSn(riToolUsageDTO.getUsageSn());
        gtMasterUsage.setBusinessUnit(riToolUsageDTO.getBusinessUnit());
        gtMasterUsage.setToolNum(riToolUsageDTO.getToolNum());
        gtMasterUsage.setLoginid(riToolUsageDTO.getLoginid());
        gtMasterUsage.setCritCode(riToolUsageDTO.getCritCode());
        if (!isNull(riToolUsageDTO.getDateUsed())) {
            gtMasterUsage.setDateUsed(riToolUsageDTO.getDateUsed());
        } else {
            DateUtils dateUtils = new DateUtils();
            gtMasterUsage.setDateUsed(dateUtils.getCurrentSQLDate());
        }

        gtMasterUsage.setReceiverNum(riRecord.getReceiverNum());
        gtMasterUsage.setPartNumber(riRecord.getPartNumber());
        gtMasterUsage.setWorkOrder(riRecord.getWorkOrder());
        gtMasterUsage.setStepOrder(riRecord.getStepOrder());
        gtMasterUsage.setStepOrderSub(riRecord.getStepOrder());
        gtMasterUsage.setProject(riRecord.getWdsProject());
        gtMasterUsage.setFactoryCode(riRecord.getFactoryCode());
        gtMasterUsage.setLocateCode(riRecord.getLocation());
        gtMasterUsage.setWorkCenter(riRecord.getLocation());
        gtMasterUsage.setProgramCode(riRecord.getProgramCode());

        return gtMasterUsage;
    }

    private void saveGtMasterUsage(List<GtMasterUsage> gtMasterUsageList) throws Exception {
        Transaction tx = null;
        try {
            ZNextId zNextId;
            tx = session.beginTransaction();
            tx.setTimeout(5000);
            for (GtMasterUsage gtMasterUsage: gtMasterUsageList) {
                zNextId = new ZNextIdGenerator().getNext(sessionFactory.openStatelessSession(), "GT_MASTER_USAGE", gtMasterUsage.getBusinessUnit(), "GT_USAGE_SN");
                gtMasterUsage.setGtUsageSn(zNextId.getNextId());
                session.persist(gtMasterUsage);
            }
            tx.commit();
        } catch (Exception exception) {
            if (tx != null) {
                tx.rollback();
            }
            throw exception;
        }
    }
    public RiRecord getRiRecord(String businessUnit, long risn) {
        Session session = sessionFactory.openSession();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "risn", risn));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "businessUnit", businessUnit));
        BaseDAO baseDAO = new BaseDAO();
        RiRecord result = baseDAO.querySingle(session, RiRecord.class, conditions);
        session.close();
        return result;
    }
}
