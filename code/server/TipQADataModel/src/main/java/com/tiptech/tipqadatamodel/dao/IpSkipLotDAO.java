// LINT_TAG 4A37E3DEC571793EB69DAEFA909E189F50B83644F9451F6F3B25F90B906F3191
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpSkipLot;
import com.tiptech.tipqadatamodel.domain.IpSkipLotAudit;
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

    public List<IpSkipLot> getIpSkipLotList(IpSkipLotListRequestDTO request, List<String> businessUnits) {
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "businessUnit", businessUnits));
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
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "lastSkipDate", request.getLastSkipDate()));
        }
        if (!isNull(request.getLastInspection())) {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "lastInspection", request.getLastInspection()));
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
                                        String rStatus, String businessUnit, boolean isForSkipping) {
        Session session = sessionFactory.getCurrentSession();
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "rStatus", rStatus));
        if (!isNullorEmpty(partGroup)) {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "partGroup", partGroup));
        } else {
            conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "partNumber", partNumber));

            if (!isNullorEmpty(operationCode) && (!isForSkipping || !"N/A".equals(operationCode))) {
                conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "operationCode", operationCode));
            }

            if (!isNullorEmpty(partRevision) && (!isForSkipping || !"N/A".equals(partRevision))) {
                conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "partRevision", partRevision));
            }
        }
        return querySingle(session, IpSkipLot.class, conditions);
    }
}
