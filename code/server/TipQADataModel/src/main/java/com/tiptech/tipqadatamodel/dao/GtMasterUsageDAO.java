/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.GtResultToolUsage;
import com.tiptech.tipqadatamodel.domain.IpResultToolUsage;
import com.tiptech.tipqadatamodel.domain.RiResultToolUsage;
import com.tiptech.tipqadatamodel.domain.SFEToolUsage;
import com.tiptech.tipqadatamodel.dto.GtMasterUsageRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author SriHarsha
 */
@Repository("GtMasterUsageDAO")
@Transactional
public class GtMasterUsageDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;

    public List<GtMasterUsage> getGtMasterUsage(List<String> businessUnits, GtMasterUsageRequestDTO req) {
        List<QueryCondition> conditions = new ArrayList<>();

        if (!StringHelper.isNullorEmpty(req.getToolNum())) {
            if (req.getToolNum().contains("%") || req.getToolNum().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNum", req.getToolNum()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNum", req.getToolNum()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getModule())) {
            if (req.getModule().contains("%") || req.getModule().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "module", req.getModule()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "module", req.getModule()));
            }
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));

        if (req.getGtUsageSn() != 0) {
            conditions.add(new QueryCondition(ConditionType.IN, "gtUsageSn", req.getGtUsageSn()));
        }
        List<OrderCondition> orderConditions = new ArrayList<>();
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "gtMasterUsagePk"));

        List<GtMasterUsage> list = queryList(GtMasterUsage.class, conditions, orderConditions);

        return list;

    }

    public GtMasterUsage getGtMasterUsage(List<String> businessUnits, String toolNum) {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new QueryCondition(ConditionType.LIKE, "toolNum", toolNum));

        GtMasterUsage gtMasterUsage = querySingle(GtMasterUsage.class, conditions);
        return gtMasterUsage;
    }

    // Bug 2669523 retest: GT Master > Asset Usage tab must also show rows from
    // SFE_TOOL_USAGE (SFE Asset Usage Entry modal), IP_RESULT_TOOL_USAGE (IP
    // criteria Assets Recorded), and GT_RESULT_TOOL_USAGE (GT Calibration
    // Record Asset). Original DAO read only GT_MASTER_USAGE; this method
    // aggregates the four sources with composite-key dedup so a row that has
    // already been migrated from SFE to GT_MASTER_USAGE (lifecycle migration
    // on operation step completion) does not appear twice.
    public List<GtMasterUsage> getAggregatedAssetUsage(List<String> businessUnits, GtMasterUsageRequestDTO req) {
        List<GtMasterUsage> aggregated = getGtMasterUsage(businessUnits, req);
        if (req == null || StringHelper.isNullorEmpty(req.getToolNum())) {
            return aggregated;
        }

        boolean moduleFilterActive = !StringHelper.isNullorEmpty(req.getModule());
        String moduleFilter = moduleFilterActive ? req.getModule() : null;

        Set<String> seenKeys = new HashSet<>();
        for (GtMasterUsage existing : aggregated) {
            seenKeys.add(buildAggregateDedupKey(existing));
        }

        if (!moduleFilterActive || matchesModuleFilter("SFE", moduleFilter)) {
            for (SFEToolUsage sfe : querySfeUsageByTool(req.getToolNum(), businessUnits)) {
                GtMasterUsage mapped = mapSfeToGtMasterUsage(sfe);
                String key = buildAggregateDedupKey(mapped);
                if (!seenKeys.contains(key)) {
                    seenKeys.add(key);
                    aggregated.add(mapped);
                }
            }
        }

        if (!moduleFilterActive || matchesModuleFilter("IP", moduleFilter)) {
            for (IpResultToolUsage ip : queryIpResultUsageByTool(req.getToolNum(), businessUnits)) {
                GtMasterUsage mapped = mapIpToGtMasterUsage(ip);
                String key = buildAggregateDedupKey(mapped);
                if (!seenKeys.contains(key)) {
                    seenKeys.add(key);
                    aggregated.add(mapped);
                }
            }
        }

        if (!moduleFilterActive || matchesModuleFilter("GT-CAL", moduleFilter)) {
            for (GtResultToolUsage gt : queryGtResultUsageByTool(req.getToolNum(), businessUnits)) {
                GtMasterUsage mapped = mapGtResultToGtMasterUsage(gt);
                String key = buildAggregateDedupKey(mapped);
                if (!seenKeys.contains(key)) {
                    seenKeys.add(key);
                    aggregated.add(mapped);
                }
            }
        }

        if (!moduleFilterActive || matchesModuleFilter("RI", moduleFilter)) {
            for (RiResultToolUsage ri : queryRiResultUsageByTool(req.getToolNum(), businessUnits)) {
                GtMasterUsage mapped = mapRiResultToGtMasterUsage(ri);
                String key = buildAggregateDedupKey(mapped);
                if (!seenKeys.contains(key)) {
                    seenKeys.add(key);
                    aggregated.add(mapped);
                }
            }
        }

        return aggregated;
    }

    private List<SFEToolUsage> querySfeUsageByTool(String toolNum, List<String> businessUnits) {
        List<QueryCondition> conds = new ArrayList<>();
        if (toolNum.contains("%") || toolNum.contains("_")) {
            conds.add(new QueryCondition(ConditionType.LIKE, "toolNum", toolNum));
        } else {
            conds.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        }
        conds.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return queryList(SFEToolUsage.class, conds);
    }

    private List<IpResultToolUsage> queryIpResultUsageByTool(String toolNum, List<String> businessUnits) {
        List<QueryCondition> conds = new ArrayList<>();
        if (toolNum.contains("%") || toolNum.contains("_")) {
            conds.add(new QueryCondition(ConditionType.LIKE, "toolNum", toolNum));
        } else {
            conds.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        }
        conds.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conds.add(new QueryCondition(ConditionType.EQ, "reasonModified", "I"));
        return queryList(IpResultToolUsage.class, conds);
    }

    private List<GtResultToolUsage> queryGtResultUsageByTool(String toolNum, List<String> businessUnits) {
        List<QueryCondition> conds = new ArrayList<>();
        if (toolNum.contains("%") || toolNum.contains("_")) {
            conds.add(new QueryCondition(ConditionType.LIKE, "toolNum", toolNum));
        } else {
            conds.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        }
        conds.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conds.add(new QueryCondition(ConditionType.EQ, "reasonModified", "I"));
        return queryList(GtResultToolUsage.class, conds);
    }

    private List<RiResultToolUsage> queryRiResultUsageByTool(String toolNum, List<String> businessUnits) {
        List<QueryCondition> conds = new ArrayList<>();
        if (toolNum.contains("%") || toolNum.contains("_")) {
            conds.add(new QueryCondition(ConditionType.LIKE, "toolNum", toolNum));
        } else {
            conds.add(new QueryCondition(ConditionType.EQ, "toolNum", toolNum));
        }
        conds.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        conds.add(new QueryCondition(ConditionType.EQ, "reasonModified", "I"));
        return queryList(RiResultToolUsage.class, conds);
    }

    private GtMasterUsage mapSfeToGtMasterUsage(SFEToolUsage src) {
        GtMasterUsage dst = new GtMasterUsage();
        dst.setGtUsageSn(src.getGtUsageSn() == null ? 0L : src.getGtUsageSn());
        dst.setModuleSn(src.getModuleSn() == null ? 0L : src.getModuleSn());
        dst.setModule(StringHelper.isNullorEmpty(src.getModule()) ? "SFE" : src.getModule());
        dst.setToolNum(src.getToolNum());
        dst.setPartNumber(src.getPartNumber());
        dst.setBusinessUnit(src.getBusinessUnit());
        dst.setWorkOrder(src.getWorkOrder());
        dst.setOperation(src.getOperationCode());
        dst.setStepOrder(src.getStepOrder());
        dst.setStepOrderSub(src.getStepOrderSub());
        dst.setLoginid(src.getWhoModified());
        dst.setDateUsed(src.getDateModified());
        return dst;
    }

    private GtMasterUsage mapIpToGtMasterUsage(IpResultToolUsage src) {
        GtMasterUsage dst = new GtMasterUsage();
        dst.setGtUsageSn(src.getUsageSn());
        dst.setModuleSn(src.getIpsn());
        dst.setModule("IP");
        dst.setToolNum(src.getToolNum());
        dst.setCritCode(src.getCritCode());
        dst.setBusinessUnit(src.getBusinessUnit());
        dst.setLoginid(src.getLoginid());
        dst.setDateUsed(src.getDateUsed());
        return dst;
    }

    private GtMasterUsage mapGtResultToGtMasterUsage(GtResultToolUsage src) {
        GtMasterUsage dst = new GtMasterUsage();
        dst.setGtUsageSn(src.getUsageSn());
        dst.setModuleSn(src.getGtsn());
        dst.setModule("GT-CAL");
        dst.setToolNum(src.getToolNum());
        dst.setCritCode(src.getCritCode());
        dst.setBusinessUnit(src.getBusinessUnit());
        dst.setLoginid(src.getLoginid());
        dst.setDateUsed(src.getDateUsed());
        return dst;
    }

    private GtMasterUsage mapRiResultToGtMasterUsage(RiResultToolUsage src) {
        GtMasterUsage dst = new GtMasterUsage();
        dst.setGtUsageSn(src.getUsageSn());
        dst.setModuleSn(src.getRisn());
        dst.setModule("RI");
        dst.setToolNum(src.getToolNum());
        dst.setCritCode(src.getCritCode());
        dst.setBusinessUnit(src.getBusinessUnit());
        dst.setLoginid(src.getLoginid());
        dst.setDateUsed(src.getDateUsed());
        return dst;
    }

    private static boolean matchesModuleFilter(String rowModule, String filter) {
        if (filter == null) return true;
        if (filter.contains("%") || filter.contains("_")) {
            String regex = filter.replace("%", ".*").replace("_", ".");
            return rowModule != null && rowModule.matches(regex);
        }
        return filter.equals(rowModule);
    }

    private static String buildAggregateDedupKey(GtMasterUsage row) {
        StringBuilder sb = new StringBuilder();
        sb.append(row.getModule() == null ? "" : row.getModule()).append('|');
        sb.append(row.getToolNum() == null ? "" : row.getToolNum()).append('|');
        sb.append(row.getBusinessUnit() == null ? "" : row.getBusinessUnit()).append('|');
        sb.append(row.getModuleSn()).append('|');
        sb.append(row.getWorkOrder() == null ? "" : row.getWorkOrder()).append('|');
        sb.append(row.getOperation() == null ? "" : row.getOperation()).append('|');
        sb.append(row.getStepOrder() == null ? "" : row.getStepOrder().toString()).append('|');
        sb.append(row.getStepOrderSub() == null ? "" : row.getStepOrderSub().toString()).append('|');
        sb.append(row.getCritCode() == null ? "" : row.getCritCode());
        return sb.toString();
    }

    public void saveOrUpdate(GtMasterUsage gtMasterUsage, boolean isNewRecord) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        try {
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);

            if (isNewRecord) {
                session.save(gtMasterUsage);
            } else {
                session.update(gtMasterUsage);
            }
           
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            session.close();
            throw e;
        }
    }

    
}
