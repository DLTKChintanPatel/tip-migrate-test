// LINT_TAG 372466FDA4DA6C82460136557E8F6690CA7B09E1E201B1CFF07E42CD52682434
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.ViewDpmResultsQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.ViewDpmResultsResponse;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GDpmResultsDAO")
@Transactional
public class GDpmResultsDAO extends BaseDAO{

     public ViewDpmResultsQueryResponseDTO getDpmResultList(List<String> businessUnitList, String partNumber, String partGroup, String operationCode, Long opportunities, Long defectsm, Long onePointDpm, Long threePointDpm, Date dateCalculatedFrom, Date dateCalculatedTo, String appliesToAll, String appliesToIp, String appliesToSn, String activateProjAccs, String loginId, String businessUnit, int limit) {
        ViewDpmResultsQueryResponseDTO response = new ViewDpmResultsQueryResponseDTO();
        List<String> appliesTo = new ArrayList<>();
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sql = new StringBuilder(128);

        sql.append("SELECT G_DPM_RESULTS.DPM_SN,\n" +
                    "       G_DPM_RESULTS.PART_NUMBER,\n" +
                    "       G_DPM_RESULTS.OPERATION_CODE,\n" +
                    "       G_DPM_RESULTS.CALC_DATE,\n" +
                    "       G_DPM_RESULTS.OPPORTUNITY_QTY,\n" +
                    "       G_DPM_RESULTS.DEFECT_QTY,\n" +
                    "       G_DPM_RESULTS.DPM_1,\n" +
                    "       G_DPM_RESULTS.DPM_3,\n" +
                    "       G_DPM_RESULTS.APPLIES_TO,\n" +
                    "       G_DPM_RESULTS.BUSINESS_UNIT,\n" +
                    "       G_DPM_RESULTS.G_DPM_RESULTS_PK,\n" +
                    "       G_ITEM_MASTER.PART_GROUP,\n" +
                    "       G_ITEM_MASTER.PROPRIETARY,\n" +
                    "       G_ITEM_MASTER.COUNTRY_CODE\n" +
                    "  FROM G_DPM_RESULTS\n" +
                    "       LEFT JOIN G_ITEM_MASTER\n" +
                    "           ON     (G_DPM_RESULTS.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER)\n" +
                    "              AND (G_ITEM_MASTER.BUSINESS_UNIT IN (:businessUnitList)) \n");
        sql.append(" WHERE 1 = 1 ");
        if(!isNullorEmpty(partNumber)){
            if(partNumber.contains("%") || partNumber.contains("_")){
                sql.append(" AND (G_DPM_RESULTS.PART_NUMBER like :partNumber) \n");
            }
            else{
                sql.append(" AND (G_DPM_RESULTS.PART_NUMBER = :partNumber) \n");
            }
        }
        
        if(!isNullorEmpty(partGroup)){
            if(partGroup.contains("%") || partGroup.contains("_")){
                sql.append(" AND (G_ITEM_MASTER.PART_GROUP like :partGroup) \n");
            }
            else{
                sql.append(" AND (G_ITEM_MASTER.PART_GROUP = :partGroup) \n");
            }
        }
        
        if(!isNullorEmpty(operationCode)){
            if(operationCode.contains("%") || operationCode.contains("_")){
                sql.append(" AND (G_DPM_RESULTS.OPERATION_CODE like :operationCode) \n");
            }
            else{
                sql.append(" AND (G_DPM_RESULTS.OPERATION_CODE = :operationCode) \n");
            }
        }
        
        if(!isNull(opportunities) && opportunities > 0){
            sql.append(" AND (G_DPM_RESULTS.OPPORTUNITY_QTY = :opportunities) \n");
        }
        if(!isNull(defectsm) && defectsm > 0){
            sql.append(" AND (G_DPM_RESULTS.DEFECT_QTY = :defectsm) \n");
        }
        if(!isNull(onePointDpm) && onePointDpm > 0){
            sql.append(" AND (G_DPM_RESULTS.DPM_1 = :onePointDpm) \n");
        }
        if(!isNull(threePointDpm) && threePointDpm > 0){
            sql.append(" AND (G_DPM_RESULTS.DPM_3 = :threePointDpm) \n");
        }
        
        if(!isNull(dateCalculatedFrom)){
            sql.append(" AND (G_DPM_RESULTS.CALC_DATE >= :dateCalculatedFrom) \n");
        }
        if(!isNull(dateCalculatedTo)){
            sql.append(" AND (G_DPM_RESULTS.CALC_DATE <= :dateCalculatedTo) \n");
        }
        if(!isNullorEmpty(appliesToIp) || !isNullorEmpty(appliesToSn)){
            if("T".equals(appliesToIp)){
                appliesTo.add("I");
            }
            if("T".equals(appliesToSn)){
                appliesTo.add("S");
            }
            if(!appliesTo.isEmpty()){
                sql.append(" AND (G_DPM_RESULTS.APPLIES_TO IN (:appliesToList)) \n");
            }
        }
        
//        if("T".equals(activateProjAccs)){
//            sql.append(projectAccess.createProjectSQL("G_SERIAL_ASSIGN.PROJECT", loginId, businessUnit, true));
//        }
        
        NativeQuery query = session.createNativeQuery( sql.toString() );
        query.setParameterList("businessUnitList", businessUnitList);
        if(!isNullorEmpty(partNumber)){
            query.setParameter("partNumber", partNumber);
        }
        if(!isNullorEmpty(partGroup)){
            query.setParameter("partGroup", partGroup);
        }
        if(!isNullorEmpty(operationCode)){
            query.setParameter("operationCode", operationCode);
        }
        if(!isNull(opportunities) && opportunities > 0){
            query.setParameter("opportunities", opportunities);
        }
         if(!isNull(defectsm) && defectsm > 0){
            query.setParameter("defectsm", defectsm);
        }
        if(!isNull(onePointDpm) && onePointDpm > 0){
            query.setParameter("onePointDpm", onePointDpm);
        }
        if(!isNull(threePointDpm) && threePointDpm > 0){
            query.setParameter("threePointDpm", threePointDpm);
        }
        if(!appliesTo.isEmpty()){
            query.setParameterList("appliesToList", appliesTo);
        }
        if(dateCalculatedFrom != null){
            query.setParameter( "dateCalculatedFrom", dateCalculatedFrom);
        }
        if(dateCalculatedTo != null){
            query.setParameter( "dateCalculatedTo", dateCalculatedTo);
        }
        if (limit > 0) {
            query.setMaxResults(limit);
        }
        
        List<Object[]> resultList = query.list();
        List<ViewDpmResultsResponse> result =  new ArrayList<>();
        for(Object[] element : resultList){
            ViewDpmResultsResponse record = new ViewDpmResultsResponse(element); //QARBON -->G_DPM_RESULTS
            result.add(record);
        }
        response.setViewDpmResultsList(result);
        return response;
     }
}
