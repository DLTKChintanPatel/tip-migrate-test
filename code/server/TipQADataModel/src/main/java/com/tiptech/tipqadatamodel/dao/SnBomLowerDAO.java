// LINT_TAG 23CFCEEA0CF71F97971DD54FE8D8057BD77D8713DCE6A1C3CDD73449712B8574
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.SnBomLower;
import java.math.BigDecimal;
import java.util.ArrayList;

import org.hibernate.Session;
import org.hibernate.Transaction;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository(value = "SnBomLowerDAO")
@Transactional
public class SnBomLowerDAO extends BaseDAO{

    @Transactional
    public List<SnBomLower> getSnBomLowerList(long ulSn, BigDecimal ulRev, String llPartNumber, List<String> businessUnitList) {


        List<SnBomLower> response = null;
        List<BaseDAO.QueryCondition> conditions = new ArrayList<>();
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "llUlsn", ulSn));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "ulRev", ulRev));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.EQ, "llPartNumber", llPartNumber));
        conditions.add(new BaseDAO.QueryCondition(BaseDAO.ConditionType.IN, "businessUnit", businessUnitList));
        response = queryList(SnBomLower.class, conditions);
        return response;
    }

    public Boolean saveOrUpdateSnBomLower(SnBomLower snBomLower, Boolean isNewRecord) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            if(isNewRecord){
                session.save(snBomLower);
            }
            else{
                session.update(snBomLower);
            }

            tx.commit();
            response = true;
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return response;
    }
}
