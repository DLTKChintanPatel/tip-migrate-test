package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.dto.SFEDashboardOperatorDataDTO;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Repository(value = "SFEDashboardDAO")
@Transactional
public class SFEDashboardDAO extends BaseDAO {
    public List<SFEDashboardOperatorDataDTO> getSFEDashboardOperatorList(String loginId, Long itemId) {
        List<SFEDashboardOperatorDataDTO> result = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(2048);

        sql.append(" SELECT DISTINCT G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER, WO.PART_NUMBER, SFC.CLOCK_IN_OUT_TIME, G_WORK_ORDER_OPERATION_STEPS.WHO_MODIFIED_STEP, \n");
        sql.append("     AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, G_WORK_ORDER_OPERATION_STEPS.STEP_ORDER_SUB \n");
        sql.append(" FROM G_WORK_ORDER_OPERATION_STEPS  \n");
        sql.append(" LEFT JOIN AC_IDS ON G_WORK_ORDER_OPERATION_STEPS.WHO_MODIFIED_STEP = AC_IDS.LOGINID\n");
        sql.append(" LEFT JOIN G_WORK_ORDERS WO ON WO.WORK_ORDER = G_WORK_ORDER_OPERATION_STEPS.WORK_ORDER\n");
        sql.append("        AND WO.BUSINESS_UNIT = G_WORK_ORDER_OPERATION_STEPS.BUSINESS_UNIT\n");
        sql.append(" LEFT JOIN SFE_CLOCK SFC ON SFC.WORK_ORDER = WO.WORK_ORDER\n");
        sql.append(" LEFT JOIN AC_IDS_BUM AIB ON AIB.LOGINID = SFC.LOGINID\n");
        sql.append("         WHERE     WORK_ORDER = :supervisor  \n");


        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("supervisor", loginId);
        List<Object[]> queryResult = query.list();
        for (Object item[] : queryResult) {
            result.add(new SFEDashboardOperatorDataDTO(item));
        }
        return result;
    }



}

