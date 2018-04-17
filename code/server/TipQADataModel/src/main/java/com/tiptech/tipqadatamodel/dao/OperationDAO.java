package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GOperationHist;
import com.tiptech.tipqadatamodel.domain.GOperationToSkill;
import com.tiptech.tipqadatamodel.domain.GOperationToSnDefect;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationDTO;
import com.tiptech.tipqadatamodel.dto.OperationSkillRelationListResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationDTO;
import com.tiptech.tipqadatamodel.dto.OperationDefectRelationListResponseDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rjw
 */
@Repository(value = "OperationDAO")
@Transactional
public class OperationDAO extends BaseDAO {

    public GOperation getOperation(String operationCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GOperation.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("operationCode", operationCode));
        cr.add(Restrictions.eq("RStatus", "A"));

        return (GOperation) cr.uniqueResult();
    }
    
    public OperationCodeQueryResponseDTO getOperationCodeQueryResult(OperationCodeQueryRequestDTO request, List<String> businessUnitList){
        
        OperationCodeQueryResponseDTO response = new OperationCodeQueryResponseDTO();
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GOperation.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!isNullorEmpty(request.getOperationCode())){
            if(request.getOperationCode().contains("%") || request.getOperationCode().contains("_")){
                cr.add(Restrictions.like("operationCode", request.getOperationCode()));
            }
            else{
                cr.add(Restrictions.eq("operationCode", request.getOperationCode()));
            }
        }
        
        if(!isNullorEmpty(request.getOperationDesc())){
            if(request.getOperationDesc().contains("%") || request.getOperationDesc().contains("_")){
                cr.add(Restrictions.like("operationDesc", request.getOperationDesc()));
            }
            else{
                cr.add(Restrictions.eq("operationDesc", request.getOperationDesc()));
            }
        }
        
        if(!isNullorEmpty(request.getrStatus())){
            cr.add(Restrictions.eq("RStatus", request.getrStatus()));
        }
        
        if(!isNullorEmpty(request.getAppliesToIp())){
            cr.add(Restrictions.eq("appliesToIp", request.getAppliesToIp()));
        }
        
        if(!isNullorEmpty(request.getAppliesToRouting())){
            cr.add(Restrictions.eq("appliesToRouting", request.getAppliesToRouting()));
        }
        
        if(!isNullorEmpty(request.getAppliesToNc())){
            cr.add(Restrictions.eq("appliesToNc", request.getAppliesToNc()));
        }
        
        if(!isNullorEmpty(request.getAppliesToSpc())){
            cr.add(Restrictions.eq("appliesToSpc", request.getAppliesToSpc()));
        }
        
        if(!isNullorEmpty(request.getRouteCode())){
            if(request.getRouteCode().contains("%") || request.getRouteCode().contains("_")){
                cr.add(Restrictions.like("routeCode", request.getRouteCode()));
            }
            else{
                cr.add(Restrictions.eq("routeCode", request.getRouteCode()));
            }
        }
        
        if(!isNullorEmpty(request.getLaunchExternalType())){
            cr.add(Restrictions.eq("launchExternalType", request.getLaunchExternalType()));
        }
        
        
        if(!isNullorEmpty(request.getOpControlFromHost())){
            cr.add(Restrictions.eq("opControlFromHost", request.getOpControlFromHost()));
        }

        if(!isNullorEmpty(request.getOpControlInspection())){
            cr.add(Restrictions.eq("opControlInspection", request.getOpControlInspection()));
        }
        
        if(!isNullorEmpty(request.getOpControlManufacturing())){
            cr.add(Restrictions.eq("opControlManufacturing", request.getOpControlManufacturing()));
        }
        
        if(!isNullorEmpty(request.getOpControlOsp())){
            cr.add(Restrictions.eq("opControlOsp", request.getOpControlOsp()));
        }
        
        if(!isNullorEmpty(request.getReworkStep())){
            cr.add(Restrictions.eq("reworkStep", request.getReworkStep()));
        }
        
        List<GOperation> resultList = cr.list();
        response.setOperationCodeList(resultList);
        
        return response;
    
    }
    public OperationSkillRelationListResponseDTO getOperationSkillRelationList(String operationCode, List<String>businessUnitList){
        
        OperationSkillRelationListResponseDTO  response = new OperationSkillRelationListResponseDTO();
        List<OperationSkillRelationDTO> gOpRelList = new ArrayList();
        
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT G_OPERATION_TO_SKILL.OPERATION_CODE OPERATION_CODE,\n"
                       + "G_OPERATION_TO_SKILL.SKILL_LEVEL SKILL_LEVEL,\n"
                       + "G_OPERATION_TO_SKILL.BUSINESS_UNIT BUSINESS_UNIT,\n"
                       + "G_OPERATION_TO_SKILL.G_OPERATION_TO_SKILL_PK G_OPERATION_TO_SKILL_PK,\n"
                       + "G_OPERATION.OPERATION_DESC OPERATION_DESC\n");
        sb.append("FROM G_OPERATION_TO_SKILL \n");
        sb.append("LEFT JOIN G_OPERATION \n");
        sb.append("ON G_OPERATION_TO_SKILL.OPERATION_CODE = G_OPERATION.OPERATION_CODE \n");
        sb.append("WHERE G_OPERATION_TO_SKILL.OPERATION_CODE = :operationCode \n" ) ;            
        sb.append("AND G_OPERATION.BUSINESS_UNIT IN :businessUnitList \n");
        sb.append("ORDER BY OPERATION_CODE\n");
                
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("operationCode", operationCode);
        query.setParameter("businessUnitList", businessUnitList);
        
        List<Object[]> results = query.list();        
        for(Object[] result : results){            
            OperationSkillRelationDTO temp = new OperationSkillRelationDTO();
            GOperationToSkill skill = new GOperationToSkill();
            skill.setOperationCode((String)result[0]);
            skill.setSkillLevel((String)result[1]);
            skill.setBusinessUnit((String)result[2]);
            skill.setGOperationToSkillPk(((BigDecimal)result[3]).longValue());
            
            temp.setgOperationToSkill(skill);
            temp.setOperationDescription((String)result[4]);
            gOpRelList.add(temp);
        }
        response.setGOpSkillRelationList(gOpRelList);
        
        return response;    
    }
    public OperationDefectRelationListResponseDTO getOperationDefectRelationList(String operationCode, List<String>businessUnitList)
    {
        OperationDefectRelationListResponseDTO  response = new OperationDefectRelationListResponseDTO();
        List<OperationDefectRelationDTO> gOpRelList = new ArrayList();
        
        StringBuilder sb = new StringBuilder(1024);
        sb.append("SELECT G_OPERATION_TO_SN_DEFECT.G_OPERATION_TO_SN_DEFECT_PK G_OPERATION_TO_SN_DEFECT_PK,\n"
                    +"G_OPERATION_TO_SN_DEFECT.OPERATION_CODE OPERATION_CODE,\n"
                    +"G_OPERATION_TO_SN_DEFECT.DEFECTCODE DEFECTCODE,\n"
                    +"G_OPERATION_TO_SN_DEFECT.BUSINESS_UNIT BUSINESS_UNIT,\n"
                    +"G_OPERATION.OPERATION_DESC OPERATION_DESC\n");        
        sb.append("FROM G_OPERATION_TO_SN_DEFECT\n");
        sb.append("LEFT JOIN G_OPERATION\n");
        sb.append("ON G_OPERATION_TO_SN_DEFECT.OPERATION_CODE = G_OPERATION.OPERATION_CODE\n");
        sb.append("WHERE G_OPERATION_TO_SN_DEFECT.OPERATION_CODE = :operationCode \n");
        sb.append("AND G_OPERATION.BUSINESS_UNIT IN :businessUnitList \n");
        sb.append("ORDER BY OPERATION_CODE\n");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("operationCode", operationCode);
        query.setParameter("businessUnitList", businessUnitList);
        
        List<Object[]> results = query.list();        
        for(Object[] result : results){        
            OperationDefectRelationDTO temp = new OperationDefectRelationDTO();
            GOperationToSnDefect defect = new GOperationToSnDefect();
            defect.setGOperationToSnDefectPk(((BigDecimal)result[0]).longValue());
            defect.setOperationCode((String)result[1]);
            defect.setDefectCode((String)result[2]);
            defect.setBusinessUnit((String)result[3]);
            
            temp.setgOperationDefect(defect);
            temp.setOperationDescription((String)result[4]);
            
            gOpRelList.add(temp);
        }
        response.setDefectRelationList(gOpRelList);
        return response;
    }
    
    public List<GOperationHist> getOperationCodeAuditTrail(String operationCode, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GOperationHist.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("operationCode", operationCode));
        List<GOperationHist> resultList = cr.list();
        return resultList;
    }
   
}
