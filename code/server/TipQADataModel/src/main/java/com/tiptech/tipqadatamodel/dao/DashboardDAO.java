/**
 *
 */
package com.tiptech.tipqadatamodel.dao;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Projections;
import org.hibernate.transform.Transformers;

import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.domain.QTypeFields;
import com.tiptech.tipqadatamodel.dto.DashboardFieldDTO;
import com.tiptech.tipqadatamodel.dto.FieldOperatorDTO;

import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 * @author vinod
 *
 */

@Repository(value = "DashboardDAO")
@Transactional

public class DashboardDAO extends BaseDAO {

    public List<String> getQueryTypes() {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(QTypeFields.class)
                .setProjection(Projections.projectionList()
                        .add(Projections.groupProperty("Q_TYPE")));
        return cr.list();
    }

    public List<DashboardFieldDTO> getFieldsForQueryType(String queryType) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT Q_FIELD.* FROM Q_FIELD JOIN Q_TYPE_FIELDS ON Q_TYPE_FIELDS.Q_FIELD_ID = Q_FIELD.ID");
        sql.append("WHERE Q_TYPE_FIELDS.Q_TYPE =:Q_TYPE");
        SQLQuery sqlQuery = session.createSQLQuery(sql.toString());
        sqlQuery.setParameter("Q_TYPE", queryType);

        sqlQuery.setResultTransformer(Transformers.aliasToBean(QField.class));

        List<QField> listOfDashboardFields = sqlQuery.list();
        Iterator<QField> itr = listOfDashboardFields.iterator();
        DashboardFieldDTO dashBoardDto = null;
        List<DashboardFieldDTO> fieldsForQueryType = new ArrayList<>();
        QField qField = null;
        while (itr.hasNext()) {
            dashBoardDto = new DashboardFieldDTO();
            qField = itr.next();
            dashBoardDto.setId((int) qField.getId());
            dashBoardDto.setDisplayName(qField.getDisplayKey());
            dashBoardDto.setDbField(qField.getDbField());
            dashBoardDto.setOpType(qField.getqOpGroupName());
            fieldsForQueryType.add(dashBoardDto);
        }
        return fieldsForQueryType;

    }

	public List<QOperation> getFieldOperators() {
		Session session = sessionFactory.getCurrentSession();
		Criteria cr = session.createCriteria(QOperation.class);
		List<QOperation> qOperationList = cr.list();
		return qOperationList;
	}
}
