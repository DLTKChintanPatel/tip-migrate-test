// LINT_TAG C87536AEBC9BCE37676E20CD4E0AAFD1E6363BADEFC500EE0100A073AA2CDFA2
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpSkipLot;
import com.tiptech.tipqadatamodel.domain.IpSkipLotAudit;
import com.tiptech.tipqadatamodel.dto.IpSkipLotAuditTrailRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpSkipLotListRequestDTO;
import org.hibernate.Session;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;;

@Repository(value = "IpSkipLotDAO")
@Transactional
public class IpSkipLotDAO extends BaseDAO{

    public List<IpSkipLot> getIpSkipLotList(IpSkipLotListRequestDTO request, List<String> businessUnitList) {
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "rStatus", request.getrStatus()));
        if (!isNullorEmpty(request.getPartNumber())) {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "partNumber", request.getPartNumber()));
        }
        if (!isNullorEmpty(request.getOperationCode())) {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "operationCode", request.getOperationCode()));
        }
        if (!isNullorEmpty(request.getPartRevision())) {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "partRevision", request.getPartRevision()));
        }
        if (!isNullorEmpty(request.getPartGroup())) {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "partGroup", request.getPartGroup()));
        }
        if (!isNull(request.getLotsSkipped()) && request.getLotsSkipped() > 0L) {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "lotsSkipped", request.getLotsSkipped()));
        }
        if (!isNull(request.getCurrentSkipped()) && request.getCurrentSkipped() > 0L) {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "currentSkipped", request.getCurrentSkipped()));
        }
        if (!isNull(request.getQualLotsReq()) && request.getQualLotsReq() > 0L) {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "qualLotsReq", request.getQualLotsReq()));
        }
        if (!isNull(request.getQualLotsCompl()) && request.getQualLotsCompl() > 0L) {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "qualLotsCompl", request.getQualLotsCompl()));
        }
        if (!isNull(request.getOverrideDays()) && request.getOverrideDays() > 0L) {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "overrideDays", request.getOverrideDays()));
        }
        if (!isNull(request.getLastSkipDate())) {
            conditions.add(new BaseDAO.QueryCondition(ConditionType.GE, "lastSkipDate", request.getLastSkipDate()));
            conditions.add(new BaseDAO.QueryCondition(ConditionType.LT, "lastSkipDate", dateUtils.addDay(request.getLastSkipDate(), 1)));
        }
        if (!isNull(request.getLastInspection())) {
            conditions.add(new BaseDAO.QueryCondition(ConditionType.GE, "lastInspection", request.getLastInspection()));
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.LT, "lastInspection", dateUtils.addDay(request.getLastInspection(), 1)));
        }
        return queryList(IpSkipLot.class, conditions);
    }

    public void saveOrUpdateIpSkipLot(IpSkipLot ipSkipLot, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        if (isNew) {
            session.save(ipSkipLot);
        } else {
            session.update(ipSkipLot);
        }
        IpSkipLotAudit ipSkipLotAudit = new IpSkipLotAudit();
        BeanUtils.copyProperties(ipSkipLot, ipSkipLotAudit);
        session.save(ipSkipLotAudit);
    }

    public IpSkipLot getIpSkipLotRecord(String partGroup, String partNumber, String operationCode, String partRevision,
                                        String rStatus, String businessUnit, boolean isForSkipping, String defaultSubstitueValue) {
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "rStatus", rStatus));
        if (!isNullorEmpty(partGroup)) {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "partGroup", partGroup));
        } else {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "partNumber", partNumber));

            if (!isNullorEmpty(operationCode) && (!isForSkipping || !defaultSubstitueValue.equals(operationCode))) {
                conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "operationCode", operationCode));
            }

            if (!isNullorEmpty(partRevision) && (!isForSkipping || !"N/A".equals(partRevision))) {
                conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "partRevision", partRevision));
            }
        }
        List<IpSkipLot> response = queryList(IpSkipLot.class, conditions);
        IpSkipLot skipLotRecord = null;
        if (response != null && !response.isEmpty()) {
            skipLotRecord = response.get(0);
        }

        return skipLotRecord;
    }

    public List<IpSkipLotAudit> getIpSkipLotAuditTrailList(IpSkipLotAuditTrailRequestDTO request, List<String> businessUnits) {
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "businessUnit", businessUnits));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "ipSkipLotPk", request.getIpSkipLotPk()));
        return queryList(IpSkipLotAudit.class, conditions);
    }

    public List<IpSkipLot> getIpSkipLotListByPartNumber(String partNumber, String rStatus, List<String> businessUnitList) {
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "rStatus", rStatus));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "partNumber", partNumber));
        return queryList(IpSkipLot.class, conditions);
    }
}
