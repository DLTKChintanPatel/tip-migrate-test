// LINT_TAG EFE56DC8A90200E9D60FCF0053F8BBD31C9B220A443D6DD1D4E55E6180F3981A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.PersonnelToSkillRelationObject;
import com.tiptech.tipqadatamodel.dto.PersonnelToSkillRelationQueryResponseDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "TmPersonnelDAO")
@Transactional
public class TmPersonnelDAO {
    final static Logger logger = LogManager.getLogger(GInspSkillLevelDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public PersonnelToSkillRelationQueryResponseDTO getPersonnelToSkillRelQueryResult (String businessUnit, String loginId, String personnelId, String firstName, String lastName, String departmentNumber, String supervisor, String skillLevel, Date dateSkillObtained, Date dateSkillExpires, String skillRequried, String designationAchieved, String documentAchieved, String appliesToAm, String appliesToNc, String appliesToCa, String appliesToRi, String appliesToGt, String appliesToSn, String appliesToIp, String appliesToTm, String rStatus ) {
        StringBuilder sb = new StringBuilder( 1024 );
        sb.append( " SELECT DISTINCT TM_PERSONNEL.PISN,\n" +
                        "  TM_PERSONNEL.PERSONNEL_ID,\n" +
                        "  TM_PERSONNEL.LOGINID,\n" +
                        "  TM_PERSONNEL.FIRSTNAME,\n" +
                        "  TM_PERSONNEL.FIRST_INITIAL,\n" +
                        "  TM_PERSONNEL.LASTNAME,\n" +
                        "  TM_PERSONNEL_BUM.BUSINESS_UNIT,\n" +
                        "  TM_PERSONNEL_BUM.SUPERVISOR,\n" +
                        "  TM_PERSONNEL_BUM.DEPT_NUM,\n" +
                        "  INSP_STAMP_ID\n" +
                        "    FROM TM_PERSONNEL\n" +
                        "          Left Join TM_PERSONNEL_BUM \n" +
                        "            ON TM_PERSONNEL.PISN =  TM_PERSONNEL_BUM.PISN\n");
//        if(!isNull(dateSkillObtained) || !isNull(dateSkillExpires) || !isNullorEmpty(skillLevel) || !isNullorEmpty(skillRequried) || !isNullorEmpty(designationAchieved) || !isNullorEmpty(documentAchieved)){
            sb.append( "          Left Join G_SKILLS_TO_EMP \n" +
                        "            ON TM_PERSONNEL_BUM.PISN = G_SKILLS_TO_EMP.PISN AND TM_PERSONNEL_BUM.BUSINESS_UNIT = G_SKILLS_TO_EMP.BUSINESS_UNIT AND G_SKILLS_TO_EMP.R_STATUS = 'A'\n" +
                        "          Left Join G_INSP_SKILL_LEVEL\n" +
                        "            ON G_SKILLS_TO_EMP.SKILL_LEVEL = G_INSP_SKILL_LEVEL.SKILL_LEVEL AND G_SKILLS_TO_EMP.BUSINESS_UNIT = G_INSP_SKILL_LEVEL.BUSINESS_UNIT");
//        }
                       
        
        sb.append(" WHERE 1=1 ");
        if(!isNullorEmpty(loginId)){
            if(loginId.contains("%") || loginId.contains("_")){
                sb.append("  AND TM_PERSONNEL.LOGINID like :loginId \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL.LOGINID = :loginId \n" );
            }
        }
        
        if(!isNullorEmpty(personnelId)){
            if(personnelId.contains("%") || personnelId.contains("_")){
                sb.append("    AND TM_PERSONNEL.PERSONNEL_ID like :personnelId '\n" );
            }
            else{
                sb.append("    AND TM_PERSONNEL.PERSONNEL_ID = :personnelId \n" );
            }
        }
        
        if(!isNullorEmpty(firstName)){
             if(firstName.contains("%") || firstName.contains("_")){
                sb.append(" AND TM_PERSONNEL.FIRSTNAME like :firstName) \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL.FIRSTNAME = :firstName) \n" );
            }
        }
        
        if(!isNullorEmpty(lastName)){
             if(lastName.contains("%") || lastName.contains("_")){
                sb.append(" AND TM_PERSONNEL.LASTNAME like :lastName) \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL.LASTNAME = :lastName) \n" );
            }
        }
        
        if(!isNullorEmpty(departmentNumber)){
             if(departmentNumber.contains("%") || departmentNumber.contains("_")){
                sb.append(" AND TM_PERSONNEL.DEPT_NUM like :departmentNumber) \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL.DEPT_NUM = :departmentNumber) \n" );
            }
        }
        
        if(!isNullorEmpty(supervisor)){
             if(supervisor.contains("%") || supervisor.contains("_")){
                sb.append(" AND TM_PERSONNEL_BUM.SUPERVISOR like :supervisor) \n" );
            }
            else{
                sb.append(" AND TM_PERSONNEL_BUM.SUPERVISOR = :supervisor) \n" );
            }
        }
        
        if(!isNullorEmpty(appliesToAm)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_AM = :appliesToAm) \n" );
        }
        if(!isNullorEmpty(appliesToCa)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_CA = :appliesToCa) \n" );
        }
        if(!isNullorEmpty(appliesToGt)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_GT = :appliesToGt) \n" );
        }
        if(!isNullorEmpty(appliesToIp)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_IP = :appliesToIp) \n" );
        }
        if(!isNullorEmpty(appliesToRi)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_RI = :appliesToRi) \n" );
        }
        if(!isNullorEmpty(appliesToSn)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_SN = :appliesToSn) \n" );
        }
        if(!isNullorEmpty(appliesToTm)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_TM = :appliesToTm) \n" );
        }
        if(!isNullorEmpty(appliesToNc)){
            sb.append(" AND (G_INSP_SKILL_LEVEL.APPLIES_TO_NC = :appliesToNc) \n" );
        }
        if(!isNullorEmpty(skillRequried)){
            sb.append(" AND G_SKILLS_TO_EMP.SKILL_REQ  = :skillRequried \n" );
        }
        if(!isNullorEmpty(designationAchieved)){
             if(designationAchieved.contains("%") || designationAchieved.contains("_")){
                sb.append(" AND G_SKILLS_TO_EMP.DESIGNATION_ACHIEVED like :designationAchieved) \n" );
            }
            else{
                sb.append(" AND G_SKILLS_TO_EMP.DESIGNATION_ACHIEVED = :designationAchieved) \n" );
            }
        }
        
        if(!isNullorEmpty(documentAchieved)){
             if(documentAchieved.contains("%") || documentAchieved.contains("_")){
                sb.append(" AND G_SKILLS_TO_EMP.DOCUMENT_ACHIEVED like :designationAchieved) \n" );
            }
            else{
                sb.append(" AND G_SKILLS_TO_EMP.DOCUMENT_ACHIEVED = :designationAchieved) \n" );
            }
        }
        sb.append(" AND TM_PERSONNEL_BUM.BUSINESS_UNIT = :businessUnit \n");
        sb.append(" AND TM_PERSONNEL.R_STATUS = :rStatus ORDER BY TM_PERSONNEL.LOGINID, TM_PERSONNEL.PERSONNEL_ID ASC \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter( "rStatus", rStatus );
        query.setParameter( "businessUnit", businessUnit);
        if(!isNullorEmpty(loginId)){
            query.setParameter( "loginId", loginId );
        }
        if(!isNullorEmpty(personnelId)){
            query.setParameter( "skillLevel", skillLevel );
        }
        if(!isNullorEmpty(firstName)){
            query.setParameter( "firstName", firstName );
        }
        if(!isNullorEmpty(lastName)){
            query.setParameter( "lastName", lastName );
        }
        if(!isNullorEmpty(departmentNumber)){
            query.setParameter( "departmentNumber", departmentNumber );
        }
        if(!isNullorEmpty(supervisor)){
            query.setParameter( "supervisor", supervisor );
        }
        if(!isNullorEmpty(appliesToAm)){
            query.setParameter( "appliesToAm", appliesToAm );
        }
        if(!isNullorEmpty(appliesToCa)){
            query.setParameter( "appliesToCa", appliesToCa );
        }     
        if(!isNullorEmpty(appliesToGt)){
            query.setParameter( "appliesToGt", appliesToGt );
        } 
        if(!isNullorEmpty(appliesToIp)){
            query.setParameter( "appliesToIp", appliesToIp );
        } 
        if(!isNullorEmpty(appliesToRi)){
            query.setParameter( "appliesToRi", appliesToRi );
        } 
        if(!isNullorEmpty(appliesToSn)){
            query.setParameter( "appliesToSn", appliesToSn );
        } 
        if(!isNullorEmpty(appliesToTm)){
            query.setParameter( "appliesToTm", appliesToTm );
        } 
        if(!isNullorEmpty(appliesToNc)){
            query.setParameter( "appliesToNc", appliesToNc );
        } 
        if(!isNullorEmpty(skillRequried)){
            query.setParameter( "skillRequried", skillRequried );
        }
        if(!isNullorEmpty(designationAchieved)){
            query.setParameter( "designationAchieved", designationAchieved );
        }
        if(!isNullorEmpty(documentAchieved)){
            query.setParameter( "documentAchieved", documentAchieved );
        }
        if(!isNullorEmpty(businessUnit)){
            query.setParameter( "businessUnit", businessUnit );
        }
        PersonnelToSkillRelationQueryResponseDTO responseList = new PersonnelToSkillRelationQueryResponseDTO();
        List<PersonnelToSkillRelationObject> resultList = new ArrayList<>();
        List<Object[]> result = query.list();
        
        for(Object[] element: result){
            PersonnelToSkillRelationObject record = new PersonnelToSkillRelationObject(element);
            resultList.add(record);
        }

        responseList.setPersonnelToSkillRelList(resultList);
        return responseList;
    }
}
