/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GContract;
import com.tiptech.tipqadatamodel.domain.GProgramProjectRel;
import com.tiptech.tipqadatamodel.dto.GetContractRequestDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.AbstractList;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "ContractDAO")
@Transactional
public class ContractDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    public GContract getContract(String aProject, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GContract.class);
        cr.add(Restrictions.eq("project", aProject));
        cr.add(Restrictions.eq("businessUnit", aBusinessUnit));
        cr.add(Restrictions.eq("RStatus", "A"));
        GContract gContract = (GContract) cr.uniqueResult();
        return gContract;
    }
    
    public List<GProgramProjectRel> getProgramProjectRel(String aProject, String aBusinessUnit, String aMasterBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProgramProjectRel.class);
        
        List<String> businessUnits = new ArrayList();
        businessUnits.add(aBusinessUnit);
        businessUnits.add(aMasterBusinessUnit);
        
        cr.add(Restrictions.eq("project", aProject));
        cr.add(Restrictions.in("businessUnit", businessUnits));

        List<GProgramProjectRel> gProgramProjectRels = cr.list();
        return gProgramProjectRels;
    }
    
    public List<GContract> getContractList(GetContractRequestDTO gContract, List<String> businessUnitList) {
        List<GContract> response = new ArrayList<>();
        if(gContract != null){
            StringBuilder sql = new StringBuilder(512);
            sql.append("SELECT *\n" +
                        "  FROM G_CONTRACT\n" +
                        " WHERE  \n");
                        if(!isNullorEmpty(gContract.getProject())){
                           sql.append( " (PROJECT = :project) AND \n" );
                        }

                        sql.append("  (   project NOT IN\n" +
                        "               (SELECT PROJECT\n" +
                        "                      FROM G_PROJECT_ID_REL\n" +
                        "                     WHERE (LOGINID = 'njp') AND (BUSINESS_UNIT = 'ORA'))\n" +
                        "            OR (project IS NULL))\n" );
                        if(!isNullorEmpty(gContract.getContract())){
                            sql.append(" AND (CONTRACT = :contract)\n" );
                        }
                        if(!isNullorEmpty(gContract.getPriorityRating())){
                            sql.append(" AND (PRIORITY_RATING = :priorityRating)\n" );
                        }
                        if(!isNullorEmpty(gContract.getAppliesToFracas())){
                            sql.append(" AND (APPLIES_TO_FRACAS = :appliesToFracas)\n" );
                        }
                        if(!isNullorEmpty(gContract.getProjectDesc())){
                            sql.append(" AND (PROJECT_DESC = :projectDesc)\n" );
                        }
                        if(!isNull(businessUnitList) && !businessUnitList.isEmpty()){
                            sql.append(" AND (BUSINESS_UNIT IN :businessUnitList)\n" );
                        }

                        sql.append(" AND (R_STATUS = 'A')");


            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.addEntity(GContract.class);
            query.setParameter("project", gContract.getProject());
            query.setParameter("contract", gContract.getContract());
            query.setParameter("priorityRating", gContract.getPriorityRating());
            query.setParameter("appliesToFracas", gContract.getAppliesToFracas());
            query.setParameter("projectDesc", gContract.getProjectDesc());
            query.setParameterList("businessUnitList", businessUnitList);
            
            response = query.list();
//            for(Object[] element : contractList){
//                GContract record = new GContract();
//                record.setProject((String)element[0]);
//                record.setProject((String)element[0]);
//            }
        }
        return response;
        
    }
    
}
