// LINT_TAG 653669846113571F723EFF34510E48BD5DD05509C36B6DAB002CFEE3E18E6B18
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SfePriority;
import com.tiptech.tipqadatamodel.domain.SfeWorkOrderPriority;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaDelete;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;

import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "SfePriorityDAO")
@Transactional
public class SfePriorityDAO extends BaseDAO {
    
    public SfePriority getWorkOrderSFEPriority(String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SfePriority> criteria = builder.createQuery(SfePriority.class);
        Root<SfePriority> root = criteria.from(SfePriority.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("workOrder"), workOrder));
        criteria.select(root)
                .where(builder
                        .and(predicates
                                .toArray(new Predicate[predicates.size()])
                        )
                );
        List<SfePriority> sfePriorityList = session.createQuery(criteria).getResultList();
        if(sfePriorityList == null || sfePriorityList.isEmpty()) {
            return null;
        }
        return sfePriorityList.get(0);
    }
    
    // TODO: will move to SfeWorkOrderPriority Related DAO
    public List<SfeWorkOrderPriority> getSfeWorkOrderPriorityList(List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SfeWorkOrderPriority> criteria = builder.createQuery(SfeWorkOrderPriority.class);
        Root<SfeWorkOrderPriority> root = criteria.from(SfeWorkOrderPriority.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        criteria.select(root)
                .where(builder
                        .and(predicates
                                .toArray(new Predicate[predicates.size()])
                        )
                );
        List<SfeWorkOrderPriority> sfeWorkOrderPriorityList = session.createQuery(criteria).getResultList();
        return sfeWorkOrderPriorityList;
    }
    
    public boolean saveOrUpdateWorkOrderPriority(String workOrder,
            String priority,
            String loginId,
            String businessUnit) throws SQLException {
        SfePriority sfePriority = getWorkOrderSFEPriority(workOrder, businessUnit);
        Date now = dateUtils.getCurrentUTCDate();
        if (sfePriority == null) {
            sfePriority = new SfePriority();
            sfePriority.setBusinessUnit(businessUnit);
            sfePriority.setAddedBy(loginId);
            sfePriority.setDateAdded(now);
            sfePriority.setWorkOrder(workOrder);
            ZNextId prioritySn = getNext("SFE_PRIORITY", businessUnit, "PRIORITY_SN");
            sfePriority.setPrioritySn(prioritySn.getNextId());
        }
        boolean result = true;
        if (priority != null
                && (sfePriority.getPriority() == null
                || !priority.equals(sfePriority.getPriority()))) {
            sfePriority.setPriority(priority);
            sfePriority.setWhoModified(loginId);
            sfePriority.setDateModified(now);
            result = saveOrUpdate(sfePriority);
        }
        return result;
    }

    public void deleteSfePriorityRecord(String workOrder, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaDelete<SfePriority> criteria = builder.createCriteriaDelete(SfePriority.class);
        Root<SfePriority> root = criteria.from(SfePriority.class);
        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("workOrder"), workOrder));
        criteria.where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        session.createQuery(criteria).executeUpdate();
    }

    public List<SfePriority> getWorkOrderSFEPriorityList(List<String> workOrderList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "workOrder", workOrderList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(SfePriority.class, conditions);
    }
}
