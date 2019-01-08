// LINT_TAG 408DB4F142102FE504533EBE9C6ABD297442B40DD0702FF80987533527A10278
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GContract;
import com.tiptech.tipqadatamodel.domain.GProgramProjectRel;
import com.tiptech.tipqadatamodel.dto.FindFormProjectListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetContractRequestDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "ContractDAO")
public class ContractDAO extends BaseDAO {

    @Transactional
    public GContract getContract(String aContract, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getContract(session, aContract, businessUnits);
    }
    
    public GContract getContract(Session session, String aContract, List<String> businessUnits) {
        Criteria cr = session.createCriteria(GContract.class);
        cr.add(Restrictions.eq("contract", aContract));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GContract gContract = (GContract) cr.uniqueResult();
        return gContract;
    }
    
    @Transactional
    public GContract getProject(String aProject, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getProject(session, aProject, businessUnits);
    }
    
    public GContract getProject(Session session, String aProject, List<String> businessUnits) {
        Criteria cr = session.createCriteria(GContract.class);
        cr.add(Restrictions.eq("project", aProject));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        GContract gContract = (GContract) cr.uniqueResult();
        return gContract;
    }
    
    @Transactional
    public GContract getContractByProject(String aProject, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GContract.class);
        cr.add(Restrictions.eq("project", aProject));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        GContract gContract = (GContract) cr.uniqueResult();
        return gContract;
    }
    
    @Transactional
    public List<GProgramProjectRel> getProgramProjectRel(String aProject, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GProgramProjectRel.class);
        
        cr.add(Restrictions.eq("project", aProject));
        cr.add(Restrictions.in("businessUnit", businessUnits));        

        List<GProgramProjectRel> gProgramProjectRels = cr.list();
        return gProgramProjectRels;
    }
    
    @Transactional
    public List<GContract> getContractList(GetContractRequestDTO gContract, List<String> businessUnits) {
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
                        "                     WHERE (LOGINID = :loginid) AND (BUSINESS_UNIT IN :businessUnits))\n" +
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
                        if(!isNull(businessUnits) && !businessUnits.isEmpty()){
                            sql.append(" AND (BUSINESS_UNIT IN :businessUnits)\n" );
                        }

                        sql.append(" AND (R_STATUS = 'A')");


            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.addEntity(GContract.class);
            query.setParameter("loginid", gContract.getLoginId());
            query.setParameter("project", gContract.getProject());
            query.setParameter("contract", gContract.getContract());
            query.setParameter("priorityRating", gContract.getPriorityRating());
            query.setParameter("appliesToFracas", gContract.getAppliesToFracas());
            query.setParameter("projectDesc", gContract.getProjectDesc());
            query.setParameterList("businessUnits", businessUnits);
            
            response = query.list();
        }
        
        return response;
    }
    
    @Transactional
    public List<GContract> getProjectCodesPerModule(List<String> businessUnitList, FindFormProjectListRequestDTO req){
        Session session = sessionFactory.getCurrentSession();
        
        return getProjectCodesPerModule(session, businessUnitList, req);
    }
    
    public List<GContract> getProjectCodesPerModule(Session session, List<String> businessUnitList, FindFormProjectListRequestDTO req){
        
        Criteria cr = session.createCriteria(GContract.class);
        
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        
        if(!isNullorEmpty(req.getProject())){
            if(req.getProject().contains("%") || req.getProject().contains("_")){
                cr.add(Restrictions.like("project", req.getProject()));
            }else{
                cr.add(Restrictions.eq("project", req.getProject()));
            }
        }
        if(!isNullorEmpty(req.getContract())){
            if(req.getContract().contains("%") || req.getContract().contains("_")){
                cr.add(Restrictions.like("contract", req.getContract()));
            }else{
                cr.add(Restrictions.eq("contract", req.getContract()));
            }
        }
        
        if(!isNullorEmpty(req.getPriorityRating())){
            if(req.getPriorityRating().contains("%") || req.getPriorityRating().contains("_")){
                cr.add(Restrictions.like("priorityRating", req.getPriorityRating()));
            }else{
                cr.add(Restrictions.eq("priorityRating", req.getPriorityRating()));
            } 
        }
        
        if(!isNullorEmpty(req.getDescription())){            
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                cr.add(Restrictions.like("projectDesc", req.getDescription()));
            }else{
                cr.add(Restrictions.eq("projectDesc", req.getDescription()));
            } 
        }

        if(!isNullorEmpty(req.getAppliesToFracas())){
            if(req.getAppliesToFracas().contains("%") || req.getAppliesToFracas().contains("_")){
                cr.add(Restrictions.like("appliesToFracas", req.getAppliesToFracas()));
            }else{
                cr.add(Restrictions.eq("appliesToFracas", req.getAppliesToFracas()));
            }
        }
        
        if(!isNullorEmpty(req.getDescription())){            
            if(req.getDescription().contains("%") || req.getDescription().contains("_")){
                cr.add(Restrictions.like("contractType", req.getContractType()));
            }else{
                cr.add(Restrictions.eq("contractType", req.getContractType()));
            } 
        }

        if ("T".equals(req.getUseProgramToProject())) {
            DetachedCriteria detachedCr = DetachedCriteria.forClass(GProgramProjectRel.class);
            detachedCr.add(Restrictions.in("businessUnit", businessUnitList));
            detachedCr.add(Restrictions.eq("programCode", req.getProgramCode()));
            detachedCr.setProjection(Projections.projectionList().add(Projections.groupProperty("project")));
            cr.add(Subqueries.propertyIn("project", detachedCr));            
        }        
        List<GContract> contractCodes = cr.list();
        
        return contractCodes;
    }
    
}
